import {
  subscribeAudioState,
  togglePlayPause,
  triggerPrevTrack,
  triggerNextTrack,
  stopAllAudio,
  bindProgressBarSeek,
  getAudioState,
  formatTime
} from "./audioPlayer.js";

let currentActiveView = "view-inicio";

function shouldShowStrip(state) {
  if (!state.owner || !state.meta) return false;
  if (currentActiveView === "view-viaje") return false;
  return true;
}

function renderRadioStrip(state) {
  const stripEl = document.getElementById("radioDockStrip");
  if (!stripEl) return;

  const visible = shouldShowStrip(state);
  stripEl.hidden = !visible;
  document.body.classList.toggle("has-radio-strip", visible);

  if (!visible) return;

  const ledEl = document.getElementById("rdLed");
  const trackEl = document.getElementById("rdTrack");
  const artistEl = document.getElementById("rdArtist");
  const timeEl = document.getElementById("rdTime");
  const prevBtn = document.getElementById("rdPrevBtn");
  const playBtn = document.getElementById("rdPlayBtn");
  const nextBtn = document.getElementById("rdNextBtn");
  const barFill = document.getElementById("rdBarFill");

  if (ledEl) {
    ledEl.classList.toggle("is-on", state.playing);
  }
  if (trackEl) {
    trackEl.textContent = state.meta.title || "SQR-21";
  }
  if (artistEl) {
    artistEl.textContent = state.meta.artist || state.meta.album || "EN RUTA";
  }
  if (timeEl) {
    timeEl.textContent = `${formatTime(state.currentTime)} / ${formatTime(state.duration)}`;
  }
  if (prevBtn) {
    prevBtn.hidden = !state.hasPrev;
  }
  if (nextBtn) {
    nextBtn.hidden = !state.hasNext;
  }
  if (playBtn) {
    playBtn.textContent = state.playing ? "❚❚" : "▶";
    playBtn.classList.toggle("is-playing", state.playing);
  }
  if (barFill) {
    barFill.style.width = `${state.pct}%`;
  }
}

export function syncCarRadioVisibility(activeViewId) {
  currentActiveView = activeViewId || "view-inicio";
  renderRadioStrip(getAudioState());
}

export function initCarRadio() {
  const prevBtn = document.getElementById("rdPrevBtn");
  const playBtn = document.getElementById("rdPlayBtn");
  const nextBtn = document.getElementById("rdNextBtn");
  const stopBtn = document.getElementById("rdStopBtn");
  const progressBar = document.getElementById("rdBar");

  prevBtn?.addEventListener("click", () => triggerPrevTrack());
  playBtn?.addEventListener("click", () => togglePlayPause());
  nextBtn?.addEventListener("click", () => triggerNextTrack());
  stopBtn?.addEventListener("click", () => stopAllAudio());
  bindProgressBarSeek(progressBar, () => Boolean(getAudioState().owner));

  subscribeAudioState(renderRadioStrip);
}
