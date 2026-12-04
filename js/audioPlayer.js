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

let autoAdvanceEnabled = true;
let shuffleEnabled = false;
let currentOwner = null;
let currentCallbacks = null;
let currentMeta = null;
let currentOnPrev = null;
let currentOnNext = null;
let globalCanvas = null;
let activeCanvas = null;

const stateListeners = new Set();

// Web Audio API (lazy init on first user playback)
let audioCtx = null;
let analyser = null;
let sourceNode = null;
let freqData = null;
let visualizerRaf = null;
let webAudioDisabled = false;

export function isAutoAdvanceEnabled() {
  return autoAdvanceEnabled;
}

export function setAutoAdvanceEnabled(val) {
  autoAdvanceEnabled = Boolean(val);
  notifyStateListeners();
}

export function isShuffleEnabled() {
  return shuffleEnabled;
}

export function setShuffleEnabled(val) {
  shuffleEnabled = Boolean(val);
  notifyStateListeners();
}

export function registerGlobalVisualizer(canvasEl) {
  globalCanvas = canvasEl || null;
  if (!activeCanvas && globalCanvas) {
    activeCanvas = globalCanvas;
    drawIdleVisualizer(activeCanvas);
  }
}

export function getAudioState() {
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  const currentTime = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
  const pct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  return {
    owner: currentOwner,
    playing: Boolean(audio.src) && !audio.paused,
    meta: currentMeta,
    currentTime,
    duration,
    pct,
    autoAdvance: autoAdvanceEnabled,
    shuffle: shuffleEnabled,
    nextLabel: currentMeta?.nextLabel || "",
    hasPrev: typeof currentOnPrev === "function",
    hasNext: typeof currentOnNext === "function"
  };
}

function notifyStateListeners() {
  const snapshot = getAudioState();
  stateListeners.forEach((listener) => {
    try {
      listener(snapshot);
    } catch {
      // Ignore listener error
    }
  });
}

export function subscribeAudioState(listener) {
  if (typeof listener !== "function") return () => {};
  stateListeners.add(listener);
  listener(getAudioState());
  return () => stateListeners.delete(listener);
}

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

function drawSegmentedColumn(ctx, x, barW, h, level) {
  const segH = 3;
  const segGap = 2;
  const step = segH + segGap;
  const maxSegs = Math.floor(h / step);
  const activeSegs = Math.max(1, Math.round(level * maxSegs));

  for (let s = 0; s < maxSegs; s++) {
    const y = h - (s + 1) * step + segGap;
    if (s < activeSegs) {
      const ratio = (s + 1) / maxSegs;
      ctx.fillStyle = ratio > 0.74 ? "#EC4E20" : "#E5A93B";
    } else {
      ctx.fillStyle = "rgba(229, 169, 59, 0.14)";
    }
    ctx.fillRect(x, y, barW, segH);
  }
}

function drawIdleVisualizer(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = "#14110B";
  ctx.fillRect(0, 0, w, h);

  const barCount = 14;
  const gap = 3;
  const barWidth = Math.max(3, Math.floor((w - gap * (barCount - 1)) / barCount));

  for (let i = 0; i < barCount; i++) {
    const x = i * (barWidth + gap);
    drawSegmentedColumn(ctx, x, barWidth, h, 0.05);
  }
}

function stopVisualizerLoop() {
  if (visualizerRaf !== null) {
    cancelAnimationFrame(visualizerRaf);
    visualizerRaf = null;
  }
  const target = activeCanvas || globalCanvas;
  if (target) {
    drawIdleVisualizer(target);
  }
}

function startVisualizerLoop() {
  stopVisualizerLoop();
  const canvas = activeCanvas || globalCanvas;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const renderFrame = () => {
    if (audio.paused) {
      stopVisualizerLoop();
      return;
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#14110B";
    ctx.fillRect(0, 0, w, h);

    const barCount = 14;
    const gap = 3;
    const barWidth = Math.max(3, Math.floor((w - gap * (barCount - 1)) / barCount));

    if (analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      for (let i = 0; i < barCount; i++) {
        const binIdx = Math.min(freqData.length - 1, Math.floor((i / barCount) * (freqData.length * 0.75)));
        const norm = freqData[binIdx] / 255;
        const x = i * (barWidth + gap);
        drawSegmentedColumn(ctx, x, barWidth, h, norm);
      }
    } else {
      const t = performance.now() * 0.006;
      for (let i = 0; i < barCount; i++) {
        const norm = 0.25 + 0.55 * Math.abs(Math.sin(t + i * 0.45));
        const x = i * (barWidth + gap);
        drawSegmentedColumn(ctx, x, barWidth, h, norm);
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

export function triggerPrevTrack() {
  if (typeof currentOnPrev === "function") {
    currentOnPrev();
  }
}

export function triggerNextTrack() {
  if (typeof currentOnNext === "function") {
    currentOnNext();
  }
}

export function pauseCurrent() {
  if (!audio.paused) {
    audio.pause();
  }
  stopVisualizerLoop();
  updateDocumentTitle(false);
  currentCallbacks?.onPlayState?.(false, "manual-pause");
  notifyStateListeners();
}

export function stopAllAudio() {
  const prevCallbacks = currentCallbacks;
  audio.pause();
  audio.currentTime = 0;
  stopVisualizerLoop();
  currentOwner = null;
  currentCallbacks = null;
  currentMeta = null;
  currentOnPrev = null;
  currentOnNext = null;
  activeCanvas = globalCanvas;
  updateDocumentTitle(false);
  prevCallbacks?.onPlayState?.(false, "stopped");
  prevCallbacks?.onProgress?.(0, audio.duration || 0, 0);
  notifyStateListeners();
}

export function seekToRatio(ratio) {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
  const clamped = Math.min(1, Math.max(0, Number(ratio)));
  audio.currentTime = clamped * audio.duration;
  const pct = clamped * 100;
  currentCallbacks?.onProgress?.(audio.currentTime, audio.duration, pct);
  notifyStateListeners();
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

export function playTrack({
  src,
  owner,
  meta = null,
  onPrev = null,
  onNext = null,
  onProgress,
  onPlayState,
  onEnded,
  onCanvas
}) {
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
  currentOnPrev = onPrev;
  currentOnNext = onNext;
  activeCanvas = onCanvas || globalCanvas || null;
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

  notifyStateListeners();

  audio.play().then(() => {
    if (currentOwner !== owner) return;
    updateDocumentTitle(true);
    currentCallbacks?.onPlayState?.(true, "play");
    startVisualizerLoop();
    notifyStateListeners();
  }).catch(() => {
    if (currentOwner !== owner) return;
    updateDocumentTitle(false);
    currentCallbacks?.onPlayState?.(false, "blocked");
    stopVisualizerLoop();
    notifyStateListeners();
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
      notifyStateListeners();
    }).catch(() => {
      updateDocumentTitle(false);
      currentCallbacks?.onPlayState?.(false, "blocked");
      notifyStateListeners();
    });
    return true;
  }

  pauseCurrent();
  return false;
}

audio.addEventListener("timeupdate", () => {
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  const pct = duration > 0 ? Math.min(100, Math.max(0, (audio.currentTime / duration) * 100)) : 0;
  currentCallbacks?.onProgress?.(audio.currentTime, duration, pct);
  notifyStateListeners();
});

audio.addEventListener("loadedmetadata", () => {
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  currentCallbacks?.onProgress?.(audio.currentTime || 0, duration, 0);
  notifyStateListeners();
});

audio.addEventListener("ended", () => {
  stopVisualizerLoop();
  const cb = currentCallbacks;
  updateDocumentTitle(false);
  cb?.onPlayState?.(false, "ended");
  cb?.onEnded?.();
  notifyStateListeners();
});
