const VOLUME_STORAGE_KEY = "lucia_volume_v1";
const BASE_TITLE = document.title || "+ 5 años · y los que quedan...";

function loadSavedVolume() {
  try {
    const raw = localStorage.getItem(VOLUME_STORAGE_KEY);
    if (raw === null) return 0.8;
    const parsed = parseFloat(raw);
    return Number.isFinite(parsed) ? Math.min(1, Math.max(0, parsed)) : 0.8;
  } catch {
    return 0.8;
  }
}

const audio = new Audio();
audio.preload = "metadata";

let masterVolume = loadSavedVolume();
audio.volume = masterVolume;

let currentOwner = null;
let currentCallbacks = null;
let currentMeta = null;
let activeCanvas = null;

// Web Audio API (lazy init on first user playback)
let audioCtx = null;
let analyser = null;
let sourceNode = null;
let freqData = null;
let visualizerRaf = null;
let webAudioDisabled = false;

function updateDocumentTitle(playing) {
  if (playing && currentMeta?.title) {
    const artistPart = currentMeta.artist ? ` · ${currentMeta.artist}` : "";
    document.title = `▶ ${currentMeta.title}${artistPart} — + 5 años`;
  } else {
    document.title = BASE_TITLE;
  }
}

function ensureAudioGraph() {
  if (webAudioDisabled || audioCtx) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      webAudioDisabled = true;
      return;
    }
    audioCtx = new AudioCtx();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    analyser.smoothingTimeConstant = 0.78;
    sourceNode = audioCtx.createMediaElementSource(audio);
    sourceNode.connect(analyser);
    analyser.connect(audioCtx.destination);
    freqData = new Uint8Array(analyser.frequencyBinCount);
  } catch {
    webAudioDisabled = true;
    audioCtx = null;
    analyser = null;
  }
}

function drawIdleVisualizer(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const barCount = 18;
  const gap = 3;
  const barWidth = Math.max(2, (w - gap * (barCount - 1)) / barCount);

  ctx.fillStyle = "rgba(103, 195, 216, 0.22)";
  for (let i = 0; i < barCount; i++) {
    const x = i * (barWidth + gap);
    const barH = 3;
    ctx.fillRect(x, h - barH, barWidth, barH);
  }
}

function stopVisualizerLoop() {
  if (visualizerRaf !== null) {
    cancelAnimationFrame(visualizerRaf);
    visualizerRaf = null;
  }
  if (activeCanvas) {
    drawIdleVisualizer(activeCanvas);
  }
}

function startVisualizerLoop() {
  stopVisualizerLoop();
  if (!activeCanvas) return;

  const canvas = activeCanvas;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const renderFrame = () => {
    if (audio.paused || activeCanvas !== canvas) {
      stopVisualizerLoop();
      return;
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const barCount = 18;
    const gap = 3;
    const barWidth = Math.max(2, (w - gap * (barCount - 1)) / barCount);
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "#67c3d8");
    grad.addColorStop(1, "#e59a6c");
    ctx.fillStyle = grad;

    if (analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      for (let i = 0; i < barCount; i++) {
        const binIdx = Math.min(freqData.length - 1, Math.floor((i / barCount) * (freqData.length * 0.75)));
        const norm = freqData[binIdx] / 255;
        const barH = Math.max(3, Math.round(norm * (h - 2)));
        const x = i * (barWidth + gap);
        ctx.fillRect(x, h - barH, barWidth, barH);
      }
    } else {
      const t = performance.now() * 0.006;
      for (let i = 0; i < barCount; i++) {
        const norm = 0.25 + 0.5 * Math.abs(Math.sin(t + i * 0.45));
        const barH = Math.max(3, Math.round(norm * (h - 2)));
        const x = i * (barWidth + gap);
        ctx.fillRect(x, h - barH, barWidth, barH);
      }
    }

    visualizerRaf = requestAnimationFrame(renderFrame);
  };

  visualizerRaf = requestAnimationFrame(renderFrame);
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function getMasterVolume() {
  return masterVolume;
}

export function setMasterVolume(vol) {
  const num = Number(vol);
  masterVolume = Number.isFinite(num) ? Math.min(1, Math.max(0, num)) : 0.8;
  audio.volume = masterVolume;
  try {
    localStorage.setItem(VOLUME_STORAGE_KEY, String(masterVolume));
  } catch {
    // Ignore storage restrictions
  }
}

export function getCurrentAudioOwner() {
  return currentOwner;
}

export function isAudioPlaying() {
  return Boolean(audio.src) && !audio.paused;
}

export function pauseCurrent() {
  if (!audio.paused) {
    audio.pause();
  }
  stopVisualizerLoop();
  updateDocumentTitle(false);
  currentCallbacks?.onPlayState?.(false, "manual-pause");
}

export function stopAllAudio() {
  const prevCallbacks = currentCallbacks;
  audio.pause();
  audio.currentTime = 0;
  stopVisualizerLoop();
  currentOwner = null;
  currentCallbacks = null;
  currentMeta = null;
  activeCanvas = null;
  updateDocumentTitle(false);
  prevCallbacks?.onPlayState?.(false, "stopped");
  prevCallbacks?.onProgress?.(0, audio.duration || 0, 0);
}

export function seekToRatio(ratio) {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
  const clamped = Math.min(1, Math.max(0, Number(ratio)));
  audio.currentTime = clamped * audio.duration;
  const pct = clamped * 100;
  currentCallbacks?.onProgress?.(audio.currentTime, audio.duration, pct);
}

export function bindProgressBarSeek(barEl, isOwnerActiveFn) {
  if (!barEl) return;
  barEl.addEventListener("click", (e) => {
    if (typeof isOwnerActiveFn === "function" && !isOwnerActiveFn()) return;
    const rect = barEl.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    seekToRatio(ratio);
  });
}

export function playTrack({ src, owner, meta = null, onProgress, onPlayState, onEnded, onCanvas }) {
  if (!src) return;

  const isSameOwner = currentOwner === owner && audio.src;
  if (!isSameOwner && currentCallbacks?.onPlayState) {
    currentCallbacks.onPlayState(false, "replaced");
  }

  const targetUrl = new URL(src, window.location.href).href;
  const needsNewSrc = audio.src !== targetUrl;

  currentOwner = owner;
  currentCallbacks = { onProgress, onPlayState, onEnded };
  currentMeta = meta;
  activeCanvas = onCanvas || null;
  if (activeCanvas) {
    drawIdleVisualizer(activeCanvas);
  }

  if (needsNewSrc) {
    audio.src = src;
    audio.currentTime = 0;
  }

  audio.volume = masterVolume;
  ensureAudioGraph();
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }

  audio.play().then(() => {
    if (currentOwner !== owner) return;
    updateDocumentTitle(true);
    currentCallbacks?.onPlayState?.(true, "play");
    startVisualizerLoop();
  }).catch(() => {
    if (currentOwner !== owner) return;
    updateDocumentTitle(false);
    currentCallbacks?.onPlayState?.(false, "blocked");
    stopVisualizerLoop();
  });
}

export function togglePlayPause() {
  if (!audio.src || !currentOwner) return false;

  if (audio.paused) {
    audio.volume = masterVolume;
    ensureAudioGraph();
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    audio.play().then(() => {
      updateDocumentTitle(true);
      currentCallbacks?.onPlayState?.(true, "play");
      startVisualizerLoop();
    }).catch(() => {
      updateDocumentTitle(false);
      currentCallbacks?.onPlayState?.(false, "blocked");
    });
    return true;
  }

  pauseCurrent();
  return false;
}

audio.addEventListener("timeupdate", () => {
  if (!currentCallbacks?.onProgress) return;
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  const pct = duration > 0 ? Math.min(100, Math.max(0, (audio.currentTime / duration) * 100)) : 0;
  currentCallbacks.onProgress(audio.currentTime, duration, pct);
});

audio.addEventListener("loadedmetadata", () => {
  if (!currentCallbacks?.onProgress) return;
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  currentCallbacks.onProgress(audio.currentTime || 0, duration, 0);
});

audio.addEventListener("ended", () => {
  stopVisualizerLoop();
  const cb = currentCallbacks;
  updateDocumentTitle(false);
  cb?.onPlayState?.(false, "ended");
  cb?.onEnded?.();
});
