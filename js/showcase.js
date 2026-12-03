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
const nfAutoAdvanceOneByOne = true;

function getShowcaseOwnerId() {
  return `showcase-${currentCategory}-${currentSlideIndex}-${nfTrackIndex}`;
}

function clearShowcaseTimer() {
  clearInterval(showcaseTimer);
  showcaseTimer = null;
}

function resetReelProgressAnimation(reelContainer) {
  if (!reelContainer) return;
  const activeProgress = reelContainer.querySelector(".reel-item.active .reel-progress");
  if (!activeProgress) return;
  activeProgress.style.animation = "none";
  void activeProgress.offsetWidth;
  activeProgress.style.animation = "";
}

function pauseReelVisual(reelContainer, paused) {
  if (!reelContainer) return;
  const activeProgress = reelContainer.querySelector(".reel-item.active .reel-progress");
  if (!activeProgress) return;
  activeProgress.style.animationPlayState = paused ? "paused" : "running";
}

export function stopShowcaseAudio() {
  clearShowcaseTimer();
  const owner = getCurrentAudioOwner();
  if (owner && owner.startsWith("showcase-")) {
    stopAllAudio();
  }
}

function goToNextSlide(reelContainer, stageEl, shouldPlay = true) {
  const items = showcaseData[currentCategory];
  if (!items || items.length <= 1) return;
  nfTrackIndex = 0;
  nfManualPause = false;
  currentSlideIndex = (currentSlideIndex + 1) % items.length;
  renderShowcase(true, reelContainer, stageEl, shouldPlay);
}

function renderNfPlayer(item, reelContainer, stageEl, autoPlay = false) {
  const boxEl = document.getElementById("nfMp3Box");
  if (!boxEl) return;

  stopShowcaseAudio();

  const hasTracks = item.player && Array.isArray(item.player.tracks) && item.player.tracks.length > 0;

  if (!hasTracks) {
    boxEl.hidden = true;
    boxEl.innerHTML = "";
    if (nfAutoAdvanceOneByOne && !nfManualPause) {
      resetReelProgressAnimation(reelContainer);
      pauseReelVisual(reelContainer, false);
      showcaseTimer = setInterval(() => {
        goToNextSlide(reelContainer, stageEl, nfAutoAdvanceOneByOne);
      }, 12000);
    } else {
      pauseReelVisual(reelContainer, true);
    }
    return;
  }

  const tracks = item.player.tracks;
  if (nfTrackIndex >= tracks.length) nfTrackIndex = 0;
  const activeTrack = tracks[nfTrackIndex];
  const ownerId = getShowcaseOwnerId();

  boxEl.hidden = false;
  boxEl.innerHTML = `
    <div class="nf-mp3-top">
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
      <button type="button" class="nf-mp3-play" id="nfPlayBtn" aria-label="Reproducir o pausar">▶</button>
    </div>
    <div class="nf-mp3-progress-row">
      <div class="nf-mp3-bar" id="nfProgressBar" title="Haz clic para saltar a otro segundo">
        <div class="nf-mp3-bar-fill" id="nfBarFill" style="width: 0%"></div>
      </div>
      <span class="nf-mp3-times" id="nfTimes">00:00 / 00:00</span>
    </div>
    <div class="nf-mp3-tracks">
      ${tracks
        .map(
          (t, idx) => `
          <button type="button" class="nf-track-pill ${idx === nfTrackIndex ? "active" : ""}" data-track="${idx}">
            ${t.name}
          </button>`
        )
        .join("")}
    </div>
  `;

  const titleEl = document.getElementById("showcaseTitle");
  const descEl = document.getElementById("showcaseDesc");
  const quoteEl = document.getElementById("showcaseQuote");
  if (titleEl) titleEl.textContent = activeTrack.name;
  if (descEl) descEl.textContent = activeTrack.note;
  if (quoteEl) quoteEl.textContent = activeTrack.quote;

  const playBtn = document.getElementById("nfPlayBtn");
  const progressBar = document.getElementById("nfProgressBar");
  const barFill = document.getElementById("nfBarFill");
  const timesEl = document.getElementById("nfTimes");
  const canvasEl = document.getElementById("nfVisualizer");

  const setPlayingUI = (playing) => {
    if (playBtn) {
      playBtn.textContent = playing ? "❚❚" : "▶";
      playBtn.classList.toggle("is-playing", playing);
    }
    pauseReelVisual(reelContainer, !playing);
  };

  const startPlayback = () => {
    if (!activeTrack.src) return;
    playTrack({
      src: activeTrack.src,
      owner: ownerId,
      onCanvas: canvasEl,
      onPlayState: (playing) => {
        nfManualPause = !playing;
        setPlayingUI(playing);
      },
      onProgress: (current, duration, pct) => {
        if (barFill) barFill.style.width = `${pct}%`;
        if (timesEl) timesEl.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
      },
      onEnded: () => {
        if (nfTrackIndex + 1 < tracks.length) {
          nfTrackIndex += 1;
          resetReelProgressAnimation(reelContainer);
          renderNfPlayer(item, reelContainer, stageEl, true);
        } else if (nfAutoAdvanceOneByOne) {
          goToNextSlide(reelContainer, stageEl, true);
        } else {
          setPlayingUI(false);
        }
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

  boxEl.querySelectorAll(".nf-track-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      nfTrackIndex = parseInt(pill.dataset.track, 10);
      nfManualPause = false;
      resetReelProgressAnimation(reelContainer);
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
    const watermarkEl = document.getElementById("showcaseWatermark");
    const subtitleEl = document.getElementById("showcaseSubtitle");
    const titleEl = document.getElementById("showcaseTitle");
    const descEl = document.getElementById("showcaseDesc");
    const giantNameEl = document.getElementById("showcaseGiantName");
    const quoteEl = document.getElementById("showcaseQuote");
    const tagEl = document.getElementById("showcaseTag");
    const imgEl = document.getElementById("showcaseImg");
    const galleryEl = document.getElementById("concertGallery");

    if (watermarkEl) watermarkEl.textContent = item.watermark;
    if (subtitleEl) subtitleEl.textContent = item.subtitle;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (giantNameEl) giantNameEl.textContent = item.giantName;
    if (quoteEl) quoteEl.textContent = item.quote;
    if (tagEl) tagEl.textContent = item.tag;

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

  renderShowcase(false, reelContainer, stageEl, false);
}
