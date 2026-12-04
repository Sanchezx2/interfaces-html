import { showcaseData } from "./data/showcaseData.js";
import {
  playTrack,
  togglePlayPause,
  getCurrentAudioOwner,
  subscribeAudioState,
  getAudioState,
  isAutoAdvanceEnabled
} from "./audioPlayer.js";
import { openLightbox } from "./extras.js";

let viewedCategory = "juegos";
let viewedSlideIndex = 0;
let selectedTrackIdx = 0;

function makeOwnerId(category, slideIdx, trackIdx) {
  return `showcase-${category}-${slideIdx}-${trackIdx}`;
}

function parseShowcaseOwner(owner) {
  if (typeof owner !== "string" || !owner.startsWith("showcase-")) return null;
  const parts = owner.split("-");
  if (parts.length !== 4) return null;
  const category = parts[1];
  const slideIdx = parseInt(parts[2], 10);
  const trackIdx = parseInt(parts[3], 10);
  if (!showcaseData[category] || Number.isNaN(slideIdx) || Number.isNaN(trackIdx)) return null;
  return { category, slideIdx, trackIdx };
}

export function isCinemaMode() {
  return document.body.classList.contains("cinema-mode");
}

export function exitCinemaMode() {
  document.body.classList.remove("cinema-mode");
}

export function navigateShowcaseSlide(delta) {
  const items = showcaseData[viewedCategory];
  if (!items || items.length <= 1) return;
  viewedSlideIndex = (viewedSlideIndex + delta + items.length) % items.length;
  selectedTrackIdx = 0;
  renderShowcase(true);
}

function playShowcaseQueueTrack(category, slideIdx, trackIdx) {
  const items = showcaseData[category];
  const item = items?.[slideIdx];
  const tracks = item?.player?.tracks;
  if (!item || !tracks || !tracks[trackIdx]) return;

  const track = tracks[trackIdx];
  const ownerId = makeOwnerId(category, slideIdx, trackIdx);

  const stepTrack = (delta) => {
    if (delta > 0) {
      if (trackIdx + 1 < tracks.length) {
        playShowcaseQueueTrack(category, slideIdx, trackIdx + 1);
      } else {
        const nextSlideIdx = (slideIdx + 1) % items.length;
        playShowcaseQueueTrack(category, nextSlideIdx, 0);
      }
    } else {
      if (trackIdx > 0) {
        playShowcaseQueueTrack(category, slideIdx, trackIdx - 1);
      } else {
        const prevSlideIdx = (slideIdx - 1 + items.length) % items.length;
        const prevTracks = items[prevSlideIdx]?.player?.tracks || [];
        const prevLastIdx = Math.max(0, prevTracks.length - 1);
        playShowcaseQueueTrack(category, prevSlideIdx, prevLastIdx);
      }
    }
  };

  const nextSlide = items[(slideIdx + 1) % items.length];
  const nextLabel =
    trackIdx + 1 < tracks.length
      ? `NEXT → ${tracks[trackIdx + 1].name}`
      : nextSlide
        ? `NEXT → ${nextSlide.label}`
        : "";

  playTrack({
    src: track.src,
    owner: ownerId,
    meta: {
      title: track.name,
      artist: item.label,
      album: track.album,
      cover: track.cover || item.player.cover || item.img,
      nextLabel
    },
    onPrev: () => stepTrack(-1),
    onNext: () => stepTrack(1),
    onEnded: () => {
      if (isAutoAdvanceEnabled()) {
        stepTrack(1);
      }
    }
  });
}

function syncPresetPanelState(state) {
  const loadBtn = document.getElementById("viajeLoadRadioBtn");
  const loadLabel = document.getElementById("viajeLoadRadioLabel");
  const pills = document.querySelectorAll("#viajeTrackPanel .nf-track-pill");
  const reelContainer = document.getElementById("showcaseReel");

  const viewedOwner = makeOwnerId(viewedCategory, viewedSlideIndex, selectedTrackIdx);
  const isCurrentLoaded = state.owner === viewedOwner;
  const isCurrentPlaying = isCurrentLoaded && state.playing;

  if (loadBtn && loadLabel) {
    loadBtn.classList.toggle("is-active", isCurrentPlaying);
    loadLabel.textContent = isCurrentPlaying
      ? "❚❚ SONANDO EN RADIO"
      : isCurrentLoaded
        ? "▶ REANUDAR EN RADIO"
        : "▶ CARGAR EN RADIO";
  }

  pills.forEach((pill) => {
    const idx = parseInt(pill.dataset.track, 10);
    const pillOwner = makeOwnerId(viewedCategory, viewedSlideIndex, idx);
    pill.classList.toggle("is-playing", state.owner === pillOwner && state.playing);
  });

  if (reelContainer) {
    const parsed = parseShowcaseOwner(state.owner);
    const progressBars = reelContainer.querySelectorAll(".reel-progress");
    progressBars.forEach((bar) => {
      bar.style.width = "0%";
    });

    if (parsed && parsed.category === viewedCategory) {
      const targetBtn = reelContainer.querySelector(`.reel-item[data-index="${parsed.slideIdx}"] .reel-progress`);
      const tracksLen = showcaseData[parsed.category]?.[parsed.slideIdx]?.player?.tracks?.length || 1;
      if (targetBtn) {
        const trackRatio = state.duration > 0 ? state.currentTime / state.duration : 0;
        const slidePct = ((parsed.trackIdx + trackRatio) / tracksLen) * 100;
        targetBtn.style.width = `${Math.min(100, Math.max(0, slidePct))}%`;
      }
    }
  }
}

function renderTrackPanel(item) {
  const panelEl = document.getElementById("viajeTrackPanel");
  if (!panelEl) return;

  const tracks = item.player?.tracks || [];
  if (!tracks.length) {
    panelEl.hidden = true;
    panelEl.innerHTML = "";
    return;
  }

  if (selectedTrackIdx >= tracks.length) selectedTrackIdx = 0;
  const activeTrack = tracks[selectedTrackIdx];

  const titleEl = document.getElementById("showcaseTitle");
  const descEl = document.getElementById("showcaseDesc");
  const quoteEl = document.getElementById("showcaseQuote");
  if (titleEl) titleEl.textContent = activeTrack.name;
  if (descEl) descEl.textContent = activeTrack.note;
  if (quoteEl) quoteEl.textContent = activeTrack.quote;

  panelEl.hidden = false;
  panelEl.innerHTML = `
    <div class="track-panel-top">
      <img
        src="${activeTrack.cover || item.player.cover}"
        alt="${activeTrack.name}"
        class="track-panel-cover"
        onerror="this.src='${item.img}'"
      >
      <div class="track-panel-meta">
        <span class="track-panel-kicker">PISTA ${String(selectedTrackIdx + 1).padStart(2, "0")} / ${String(tracks.length).padStart(2, "0")}</span>
        <div class="track-panel-name">${activeTrack.name}</div>
        <div class="track-panel-album">${activeTrack.album}</div>
      </div>
      <button type="button" class="radio-load-btn" id="viajeLoadRadioBtn">
        <span class="radio-load-led" aria-hidden="true"></span>
        <span id="viajeLoadRadioLabel">▶ CARGAR EN RADIO</span>
      </button>
    </div>

    <div class="nf-mp3-tracks">
      ${tracks
        .map(
          (t, idx) => `
          <button type="button" class="nf-track-pill ${idx === selectedTrackIdx ? "active" : ""}" data-track="${idx}">
            <span class="preset-num">[${idx + 1}]</span> ${t.name}
          </button>`
        )
        .join("")}
    </div>
  `;

  const loadBtn = document.getElementById("viajeLoadRadioBtn");
  loadBtn?.addEventListener("click", () => {
    const targetOwner = makeOwnerId(viewedCategory, viewedSlideIndex, selectedTrackIdx);
    if (getCurrentAudioOwner() === targetOwner) {
      togglePlayPause();
    } else {
      playShowcaseQueueTrack(viewedCategory, viewedSlideIndex, selectedTrackIdx);
    }
  });

  panelEl.querySelectorAll(".nf-track-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      selectedTrackIdx = parseInt(pill.dataset.track, 10);
      renderTrackPanel(item);
      playShowcaseQueueTrack(viewedCategory, viewedSlideIndex, selectedTrackIdx);
    });
  });

  syncPresetPanelState(getAudioState());
}

function renderShowcase(animate) {
  const reelContainer = document.getElementById("showcaseReel");
  const stageEl = document.getElementById("showcaseStage");
  const items = showcaseData[viewedCategory];
  const item = items?.[viewedSlideIndex];
  if (!item || !reelContainer || !stageEl) return;

  reelContainer.innerHTML = items
    .map(
      (entry, idx) => `
      <button class="reel-item ${idx === viewedSlideIndex ? "active" : ""}" data-index="${idx}" type="button">
        0${idx + 1} · ${entry.label}
        <span class="reel-progress"></span>
      </button>`
    )
    .join("");

  reelContainer.querySelectorAll(".reel-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      viewedSlideIndex = parseInt(btn.dataset.index, 10);
      selectedTrackIdx = 0;
      renderShowcase(true);
    });
  });

  const updateContent = () => {
    const sectionEl = document.getElementById("cap-viaje");
    if (sectionEl) {
      sectionEl.style.setProperty("--stage-accent", item.accent || "236, 78, 32");
    }

    const watermarkEl = document.getElementById("showcaseWatermark");
    const subtitleEl = document.getElementById("showcaseSubtitle");
    const titleEl = document.getElementById("showcaseTitle");
    const descEl = document.getElementById("showcaseDesc");
    const giantNameEl = document.getElementById("showcaseGiantName");
    const quoteEl = document.getElementById("showcaseQuote");
    const tagEl = document.getElementById("showcaseTag");
    const indexStampEl = document.getElementById("showcaseIndexStamp");
    const imgEl = document.getElementById("showcaseImg");
    const galleryEl = document.getElementById("concertGallery");

    if (watermarkEl) watermarkEl.textContent = item.watermark;
    if (subtitleEl) subtitleEl.textContent = item.subtitle;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (giantNameEl) giantNameEl.textContent = item.giantName;
    if (quoteEl) quoteEl.textContent = item.quote;
    if (tagEl) tagEl.textContent = item.tag;
    if (indexStampEl) {
      indexStampEl.textContent = `FICH. ${String(viewedSlideIndex + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
    }

    if (imgEl) {
      imgEl.src = item.img;
      imgEl.alt = item.giantName;

      if (item.giantName === "JENNIE") {
        imgEl.style.width = "auto";
        imgEl.style.maxWidth = "100%";
        imgEl.style.height = "100%";
        imgEl.style.objectFit = "contain";
        imgEl.style.objectPosition = `${item.posX || "50%"} ${item.posY || "80%"}`;
        imgEl.style.marginTop = item.offsetY || "0px";
        imgEl.style.transform = `scale(${item.zoom || 1})`;
        imgEl.style.transformOrigin = "center bottom";
      } else {
        imgEl.style.width = "";
        imgEl.style.maxWidth = "";
        imgEl.style.objectFit = "";
        imgEl.style.transform = "";
        imgEl.style.transformOrigin = "";
        imgEl.style.objectPosition = `${item.posX || "50%"} ${item.posY || "0%"}`;
        imgEl.style.height = `${(item.zoom || 1.5) * 100}%`;
        imgEl.style.marginTop = item.offsetY || "0px";
      }
    }

    if (galleryEl) {
      if (item.gallery && item.gallery.length > 0) {
        const galleryItems = item.gallery.map((photoSrc, i) => ({
          src: photoSrc,
          note: `Concierto ${item.label} · Foto ${i + 1}`,
          subnote: "Recuerdo impreso"
        }));

        galleryEl.hidden = false;
        galleryEl.innerHTML = galleryItems
          .map(
            (photo, i) => `
            <button type="button" class="concert-photo-card" data-gallery-idx="${i}" aria-label="Ampliar foto concierto ${i + 1}">
              <img src="${photo.src}" alt="${photo.note}">
            </button>`
          )
          .join("");

        galleryEl.querySelectorAll(".concert-photo-card").forEach((card) => {
          card.addEventListener("click", () => {
            const idx = parseInt(card.dataset.galleryIdx, 10);
            openLightbox(galleryItems, idx);
          });
        });
      } else {
        galleryEl.hidden = true;
        galleryEl.innerHTML = "";
      }
    }

    const bgPhotoEl = document.getElementById("showcaseBgPhoto");
    if (bgPhotoEl) {
      if (item.bgImg) {
        bgPhotoEl.style.backgroundImage = `url("${item.bgImg}")`;
        bgPhotoEl.classList.add("is-visible");
      } else {
        bgPhotoEl.classList.remove("is-visible");
      }
    }

    renderTrackPanel(item);
  };

  if (animate) {
    stageEl.classList.add("is-switching");
    setTimeout(() => {
      updateContent();
      stageEl.classList.remove("is-switching");
    }, 200);
  } else {
    updateContent();
  }
}

function setupShowcaseParallax() {
  const editorialEl = document.getElementById("viajeEditorial");
  const watermarkEl = document.getElementById("showcaseWatermark");
  const visualWrapEl = document.querySelector("#viajeEditorial .showcase-visual");
  if (!editorialEl || !watermarkEl || !visualWrapEl) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  editorialEl.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 1024) return;
    const rect = editorialEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    watermarkEl.style.transform = `translate(calc(-50% + ${(-nx * 20).toFixed(1)}px), calc(-50% + ${(-ny * 14).toFixed(1)}px))`;
    visualWrapEl.style.transform = `translate(${(nx * 10).toFixed(1)}px, ${(ny * 6).toFixed(1)}px)`;
  });

  editorialEl.addEventListener("mouseleave", () => {
    watermarkEl.style.transform = "";
    visualWrapEl.style.transform = "";
  });
}

export function initShowcase() {
  const catButtons = document.querySelectorAll(".cat-tab");
  const prevBtn = document.getElementById("showcasePrevBtn");
  const nextBtn = document.getElementById("showcaseNextBtn");
  const cinemaBtn = document.getElementById("cinemaModeBtn");
  const exitCinemaBtn = document.getElementById("exitCinemaBtn");

  catButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      catButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      viewedCategory = btn.dataset.category;
      viewedSlideIndex = 0;
      selectedTrackIdx = 0;
      renderShowcase(true);
    });
  });

  prevBtn?.addEventListener("click", () => navigateShowcaseSlide(-1));
  nextBtn?.addEventListener("click", () => navigateShowcaseSlide(1));

  cinemaBtn?.addEventListener("click", () => {
    document.body.classList.add("cinema-mode");
  });

  exitCinemaBtn?.addEventListener("click", exitCinemaMode);

  subscribeAudioState(syncPresetPanelState);
  setupShowcaseParallax();
  renderShowcase(false);
}
