import {
  subscribeAudioState,
  togglePlayPause,
  triggerPrevTrack,
  triggerNextTrack,
  stopAllAudio,
  bindProgressBarSeek,
  getAudioState,
  formatTime,
  isAutoAdvanceEnabled,
  setAutoAdvanceEnabled,
  isShuffleEnabled,
  setShuffleEnabled,
  registerGlobalVisualizer
} from "./audioPlayer.js";

function renderRadioConsole(state) {
  const ledEl = document.getElementById("radioLed");
  const coverEl = document.getElementById("radioCover");
  const trackEl = document.getElementById("radioTrack");
  const artistEl = document.getElementById("radioArtist");
  const timeEl = document.getElementById("radioTime");
  const nextHintEl = document.getElementById("radioNextHint");
  const prevBtn = document.getElementById("radioPrevBtn");
  const playBtn = document.getElementById("radioPlayBtn");
  const nextBtn = document.getElementById("radioNextBtn");
  const autoBtn = document.getElementById("radioAutoBtn");
  const mixBtn = document.getElementById("radioMixBtn");
  const stopBtn = document.getElementById("radioStopBtn");
  const barFill = document.getElementById("radioBarFill");

  const hasTrack = Boolean(state.owner && state.meta);

  if (ledEl) {
    ledEl.classList.toggle("is-on", state.playing);
  }

  if (coverEl) {
    if (hasTrack && state.meta.cover) {
      coverEl.src = state.meta.cover;
      coverEl.alt = state.meta.title || "";
      coverEl.hidden = false;
    } else {
      coverEl.hidden = true;
      coverEl.src = "";
    }
  }

  if (trackEl) {
    trackEl.textContent = hasTrack ? state.meta.title : "BLAUPUNKT SQR-21 · EN ESPERA";
  }

  if (artistEl) {
    artistEl.textContent = hasTrack
      ? [state.meta.artist, state.meta.album].filter(Boolean).join(" · ")
      : "ELIGE UNA PISTA ARRIBA";
  }

  if (timeEl) {
    timeEl.textContent = hasTrack
      ? `${formatTime(state.currentTime)} / ${formatTime(state.duration)}`
      : "00:00 / 00:00";
  }

  if (nextHintEl) {
    if (!hasTrack) {
      nextHintEl.textContent = state.shuffle ? "MIX ACTIVO · ELIGE PISTA" : "RADIO GLOBAL ACTIVA";
    } else if (state.shuffle) {
      nextHintEl.textContent = state.autoAdvance ? "MIX ALEATORIO" : "MIX · AUTO OFF";
    } else if (!state.autoAdvance) {
      nextHintEl.textContent = "AUTO OFF";
    } else {
      nextHintEl.textContent = state.nextLabel || "COLA ACTIVA";
    }
  }

  if (prevBtn) prevBtn.disabled = !hasTrack || !state.hasPrev;
  if (nextBtn) nextBtn.disabled = !hasTrack || !state.hasNext;
  if (playBtn) {
    playBtn.disabled = !hasTrack;
    playBtn.textContent = state.playing ? "❚❚" : "▶";
    playBtn.classList.toggle("is-playing", state.playing);
  }
  if (stopBtn) stopBtn.disabled = !hasTrack;

  if (autoBtn) {
    autoBtn.classList.toggle("is-on", state.autoAdvance);
    autoBtn.setAttribute("aria-pressed", String(state.autoAdvance));
    autoBtn.textContent = state.autoAdvance ? "AUTO ON" : "AUTO OFF";
  }

  if (mixBtn) {
    mixBtn.classList.toggle("is-on", Boolean(state.shuffle));
    mixBtn.setAttribute("aria-pressed", String(Boolean(state.shuffle)));
    mixBtn.textContent = state.shuffle ? "MIX ON" : "MIX OFF";
  }

  if (barFill) {
    barFill.style.width = `${hasTrack ? state.pct : 0}%`;
  }
}

export function initCarRadio() {
  const canvasEl = document.getElementById("radioVisualizer");
  const prevBtn = document.getElementById("radioPrevBtn");
  const playBtn = document.getElementById("radioPlayBtn");
  const nextBtn = document.getElementById("radioNextBtn");
  const autoBtn = document.getElementById("radioAutoBtn");
  const mixBtn = document.getElementById("radioMixBtn");
  const stopBtn = document.getElementById("radioStopBtn");
  const progressBar = document.getElementById("radioBar");

  registerGlobalVisualizer(canvasEl);

  prevBtn?.addEventListener("click", () => triggerPrevTrack());
  playBtn?.addEventListener("click", () => togglePlayPause());
  nextBtn?.addEventListener("click", () => triggerNextTrack());
  autoBtn?.addEventListener("click", () => setAutoAdvanceEnabled(!isAutoAdvanceEnabled()));
  mixBtn?.addEventListener("click", () => setShuffleEnabled(!isShuffleEnabled()));
  stopBtn?.addEventListener("click", () => stopAllAudio());
  bindProgressBarSeek(progressBar, () => Boolean(getAudioState().owner));

  subscribeAudioState(renderRadioConsole);
}
