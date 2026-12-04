import { showcaseData } from "./data/showcaseData.js";
import {
  playTrack,
  togglePlayPause,
  stopAllAudio,
  getCurrentAudioOwner,
  bindProgressBarSeek,
  formatTime
} from "./audioPlayer.js";
import { openLightbox } from "./extras.js";

let currentCategory = "juegos";
let currentSlideIndex = 0;
let showcaseTimer = null;

let nfTrackIndex = 0;
let nfManualPause = false;
let autoAdvanceEnabled = true;

function getShowcaseOwnerId() {
  return `showcase-${currentCategory}-${currentSlideIndex}-${nfTrackIndex}`;
}

function clearShowcaseTimer() {
  clearInterval(showcaseTimer);
  showcaseTimer = null;
}

function setReelProgressWidth(reelContainer, pct) {
  if (!reelContainer) return;
  const activeProgress = reelContainer.querySelector(".reel-item.active .reel-progress");
  if (!activeProgress) return;
  const clamped = Math.min(100, Math.max(0, Number(pct) || 0));
  activeProgress.style.width = `${clamped}%`;
}

export function stopShowcaseAudio() {
  clearShowcaseTimer();
  const owner = getCurrentAudioOwner();
  if (owner && owner.startsWith("showcase-")) {
    stopAllAudio();
  }
}

export function isCinemaMode() {
  return document.body.classList.contains("cinema-mode");
}

export function exitCinemaMode() {
  document.body.classList.remove("cinema-mode");
}

function goToNextSlide(reelContainer, stageEl, shouldPlay = true) {
  const items = showcaseData[currentCategory];
  if (!items || items.length <= 1) return;
  nfTrackIndex = 0;
  nfManualPause = false;
  currentSlideIndex = (currentSlideIndex + 1) % items.length;
  renderShowcase(true, reelContainer, stageEl, shouldPlay);
}

function goToPrevSlide(reelContainer, stageEl, shouldPlay = true) {
  const items = showcaseData[currentCategory];
  if (!items || items.length <= 1) return;
  nfTrackIndex = 0;
  nfManualPause = false;
  currentSlideIndex = (currentSlideIndex - 1 + items.length) % items.length;
  renderShowcase(true, reelContainer, stageEl, shouldPlay);
}

export function navigateShowcaseSlide(delta) {
  const reelContainer = document.getElementById("showcaseReel");
  const stageEl = document.getElementById("showcaseStage");
  if (!reelContainer || !stageEl) return;
  if (delta < 0) {
    goToPrevSlide(reelContainer, stageEl, !nfManualPause);
  } else {
    goToNextSlide(reelContainer, stageEl, !nfManualPause);
  }
}

function renderNfPlayer(item, reelContainer, stageEl, autoPlay = false) {
  const boxEl = document.getElementById("nfMp3Box");
  if (!boxEl) return;

  clearShowcaseTimer();

  const items = showcaseData[currentCategory] || [];
  const hasTracks = item.player && Array.isArray(item.player.tracks) && item.player.tracks.length > 0;

  if (!hasTracks) {
    stopShowcaseAudio();
    boxEl.hidden = true;
    boxEl.innerHTML = "";
    if (autoAdvanceEnabled && !nfManualPause) {
      showcaseTimer = setInterval(() => {
        goToNextSlide(reelContainer, stageEl, true);
      }, 12000);
    }
    return;
  }

  const tracks = item.player.tracks;
  if (nfTrackIndex >= tracks.length) nfTrackIndex = 0;
  const activeTrack = tracks[nfTrackIndex];
  const ownerId = getShowcaseOwnerId();
  const trackCode = `TRK ${String(nfTrackIndex + 1).padStart(2, "0")}/${String(tracks.length).padStart(2, "0")}`;

  const nextSlide = items.length > 1 ? items[(currentSlideIndex + 1) % items.length] : null;
  const upNextText =
    nfTrackIndex + 1 < tracks.length
      ? `NEXT → ${tracks[nfTrackIndex + 1].name}`
      : nextSlide
        ? `NEXT FICHA → ${nextSlide.label}`
        : "FIN DE CINTA";

  setReelProgressWidth(reelContainer, (nfTrackIndex / tracks.length) * 100);

  boxEl.hidden = false;
  boxEl.innerHTML = `
    <div class="radio-faceplate">
      <div class="radio-brand-row">
        <div class="radio-brand-left">
          <span class="radio-led" id="nfRadioLed" aria-hidden="true"></span>
          <span class="radio-brand-name">BLAUPUNKT · SQR-21</span>
        </div>
        <div class="perf-grid radio-speaker-grill" aria-hidden="true"></div>
      </div>

      <div class="radio-lcd">
        <div class="radio-lcd-head">
          <span class="radio-trk-code">${trackCode}</span>
          <span class="nf-mp3-times" id="nfTimes">00:00 / 00:00</span>
          <span class="radio-auto-flag ${autoAdvanceEnabled ? "is-on" : ""}" id="nfAutoFlag">AUTO ${autoAdvanceEnabled ? "ON" : "OFF"}</span>
        </div>

        <div class="radio-lcd-main">
          <img
            src="${activeTrack.cover || item.player.cover}"
            alt="${activeTrack.name}"
            class="nf-mp3-cover"
            onerror="this.src='${item.img}'"
          >
          <div class="nf-mp3-meta">
            <div class="nf-mp3-track">${activeTrack.name}</div>
            <div class="nf-mp3-album">${activeTrack.album}</div>
          </div>
          <canvas class="mp3-visualizer" id="nfVisualizer" width="84" height="24" aria-hidden="true"></canvas>
        </div>

        <div class="nf-mp3-bar" id="nfProgressBar" title="Haz clic para saltar a otro segundo">
          <div class="nf-mp3-bar-fill" id="nfBarFill" style="width: 0%"></div>
        </div>

        <div class="radio-lcd-foot">
          <span class="nf-mp3-upnext" title="${upNextText}">${upNextText}</span>
        </div>
      </div>

      <div class="radio-deck-controls">
        <div class="nf-mp3-controls">
          <button type="button" class="nf-mp3-step" id="nfPrevTrackBtn" aria-label="Pista anterior" title="Anterior">◄◄</button>
          <button type="button" class="nf-mp3-play" id="nfPlayBtn" aria-label="Reproducir o pausar">▶</button>
          <button type="button" class="nf-mp3-step" id="nfNextTrackBtn" aria-label="Siguiente pista" title="Siguiente">►►</button>
        </div>

        <button type="button" class="nf-auto-toggle ${autoAdvanceEnabled ? "is-on" : ""}" id="nfAutoToggleBtn" aria-pressed="${autoAdvanceEnabled}">
          AUTO
        </button>
      </div>

      <div class="nf-mp3-tracks">
        ${tracks
          .map(
            (t, idx) => `
            <button type="button" class="nf-track-pill ${idx === nfTrackIndex ? "active" : ""}" data-track="${idx}">
              <span class="preset-num">[${idx + 1}]</span> ${t.name}
            </button>`
          )
          .join("")}
      </div>
    </div>
  `;

  const titleEl = document.getElementById("showcaseTitle");
  const descEl = document.getElementById("showcaseDesc");
  const quoteEl = document.getElementById("showcaseQuote");
  if (titleEl) titleEl.textContent = activeTrack.name;
  if (descEl) descEl.textContent = activeTrack.note;
  if (quoteEl) quoteEl.textContent = activeTrack.quote;

  const ledEl = document.getElementById("nfRadioLed");
  const playBtn = document.getElementById("nfPlayBtn");
  const prevTrackBtn = document.getElementById("nfPrevTrackBtn");
  const nextTrackBtn = document.getElementById("nfNextTrackBtn");
  const autoToggleBtn = document.getElementById("nfAutoToggleBtn");
  const autoFlagEl = document.getElementById("nfAutoFlag");
  const progressBar = document.getElementById("nfProgressBar");
  const barFill = document.getElementById("nfBarFill");
  const timesEl = document.getElementById("nfTimes");
  const canvasEl = document.getElementById("nfVisualizer");

  const setPlayingUI = (playing) => {
    if (playBtn) {
      playBtn.textContent = playing ? "❚❚" : "▶";
      playBtn.classList.toggle("is-playing", playing);
    }
    if (ledEl) {
      ledEl.classList.toggle("is-on", playing);
    }
  };

  const stepPrev = () => {
    nfManualPause = false;
    if (nfTrackIndex > 0) {
      nfTrackIndex -= 1;
      renderNfPlayer(item, reelContainer, stageEl, true);
    } else {
      goToPrevSlide(reelContainer, stageEl, true);
    }
  };

  const stepNext = () => {
    nfManualPause = false;
    if (nfTrackIndex + 1 < tracks.length) {
      nfTrackIndex += 1;
      renderNfPlayer(item, reelContainer, stageEl, true);
    } else {
      goToNextSlide(reelContainer, stageEl, true);
    }
  };

  const startPlayback = () => {
    if (!activeTrack.src) return;
    playTrack({
      src: activeTrack.src,
      owner: ownerId,
      meta: {
        title: activeTrack.name,
        artist: item.label,
        album: activeTrack.album,
        cover: activeTrack.cover || item.player.cover || item.img,
        trackLabel: trackCode
      },
      onPrev: stepPrev,
      onNext: stepNext,
      onCanvas: canvasEl,
      onPlayState: (playing, reason) => {
        if (reason === "manual-pause") {
          nfManualPause = true;
        } else if (playing) {
          nfManualPause = false;
        }
        setPlayingUI(playing);
      },
      onProgress: (current, duration, pct) => {
        if (barFill) barFill.style.width = `${pct}%`;
        if (timesEl) timesEl.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
        const trackRatio = duration > 0 ? current / duration : 0;
        const slidePct = ((nfTrackIndex + trackRatio) / tracks.length) * 100;
        setReelProgressWidth(reelContainer, slidePct);
      },
      onEnded: () => {
        if (!autoAdvanceEnabled) {
          setPlayingUI(false);
          return;
        }
        stepNext();
      }
    });
  };

  bindProgressBarSeek(progressBar, () => getCurrentAudioOwner() === ownerId);

  playBtn?.addEventListener("click", () => {
    if (!activeTrack.src) return;
    if (getCurrentAudioOwner() === ownerId) {
      const nowPlaying = togglePlayPause();
      nfManualPause = !nowPlaying;
    } else {
      nfManualPause = false;
      startPlayback();
    }
  });

  prevTrackBtn?.addEventListener("click", stepPrev);
  nextTrackBtn?.addEventListener("click", stepNext);

  autoToggleBtn?.addEventListener("click", () => {
    autoAdvanceEnabled = !autoAdvanceEnabled;
    autoToggleBtn.classList.toggle("is-on", autoAdvanceEnabled);
    autoToggleBtn.setAttribute("aria-pressed", String(autoAdvanceEnabled));
    if (autoFlagEl) {
      autoFlagEl.textContent = `AUTO ${autoAdvanceEnabled ? "ON" : "OFF"}`;
      autoFlagEl.classList.toggle("is-on", autoAdvanceEnabled);
    }
  });

  boxEl.querySelectorAll(".nf-track-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      nfTrackIndex = parseInt(pill.dataset.track, 10);
      nfManualPause = false;
      renderNfPlayer(item, reelContainer, stageEl, true);
    });
  });

  if (autoPlay && !nfManualPause) {
    startPlayback();
  } else {
    setPlayingUI(false);
  }
}

function renderShowcase(animate, reelContainer, stageEl, autoPlay = false) {
  const items = showcaseData[currentCategory];
  const item = items[currentSlideIndex];
  if (!item || !reelContainer || !stageEl) return;

  reelContainer.innerHTML = items
    .map(
      (entry, idx) => `
      <button class="reel-item ${idx === currentSlideIndex ? "active" : ""}" data-index="${idx}" type="button">
        0${idx + 1} · ${entry.label}
        <span class="reel-progress"></span>
      </button>`
    )
    .join("");

  reelContainer.querySelectorAll(".reel-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      nfTrackIndex = 0;
      nfManualPause = false;
      currentSlideIndex = parseInt(btn.dataset.index, 10);
      renderShowcase(true, reelContainer, stageEl, true);
    });
  });

  const updateContent = () => {
    const viewEl = document.getElementById("view-viaje");
    if (viewEl) {
      viewEl.style.setProperty("--stage-accent", item.accent || "236, 78, 32");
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
      indexStampEl.textContent = `FICH. ${String(currentSlideIndex + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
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

    renderNfPlayer(item, reelContainer, stageEl, autoPlay);
  };

  if (animate) {
    stageEl.classList.add("is-switching");
    setTimeout(() => {
      updateContent();
      stageEl.classList.remove("is-switching");
    }, 220);
  } else {
    updateContent();
  }
}

function setupShowcaseParallax() {
  const viewEl = document.getElementById("view-viaje");
  const watermarkEl = document.getElementById("showcaseWatermark");
  const visualWrapEl = document.querySelector("#view-viaje .showcase-visual");
  if (!viewEl || !watermarkEl || !visualWrapEl) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  viewEl.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 1024) return;
    const rect = viewEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    watermarkEl.style.transform = `translate(calc(-50% + ${(-nx * 20).toFixed(1)}px), calc(-50% + ${(-ny * 14).toFixed(1)}px))`;
    visualWrapEl.style.transform = `translate(${(nx * 10).toFixed(1)}px, ${(ny * 6).toFixed(1)}px)`;
  });

  viewEl.addEventListener("mouseleave", () => {
    watermarkEl.style.transform = "";
    visualWrapEl.style.transform = "";
  });
}

export function startShowcaseAutoplay() {
  const reelContainer = document.getElementById("showcaseReel");
  const stageEl = document.getElementById("showcaseStage");
  if (!reelContainer || !stageEl) return;
  nfManualPause = false;
  renderShowcase(false, reelContainer, stageEl, true);
}

export function initShowcase() {
  const reelContainer = document.getElementById("showcaseReel");
  const stageEl = document.getElementById("showcaseStage");
  const catButtons = document.querySelectorAll(".cat-tab");
  const prevBtn = document.getElementById("showcasePrevBtn");
  const nextBtn = document.getElementById("showcaseNextBtn");
  const cinemaBtn = document.getElementById("cinemaModeBtn");
  const exitCinemaBtn = document.getElementById("exitCinemaBtn");
  if (!reelContainer || !stageEl) return;

  catButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      catButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      currentSlideIndex = 0;
      nfTrackIndex = 0;
      nfManualPause = false;
      renderShowcase(true, reelContainer, stageEl, true);
    });
  });

  prevBtn?.addEventListener("click", () => {
    nfManualPause = false;
    goToPrevSlide(reelContainer, stageEl, true);
  });

  nextBtn?.addEventListener("click", () => {
    nfManualPause = false;
    goToNextSlide(reelContainer, stageEl, true);
  });

  cinemaBtn?.addEventListener("click", () => {
    document.body.classList.add("cinema-mode");
  });

  exitCinemaBtn?.addEventListener("click", exitCinemaMode);

  setupShowcaseParallax();
  renderShowcase(false, reelContainer, stageEl, false);
}
