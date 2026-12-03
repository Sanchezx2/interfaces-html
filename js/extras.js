import { gamesToTryData, printedPhotosData, defaultBucketList } from "./data/extrasData.js";
import {
  playTrack,
  togglePlayPause,
  getCurrentAudioOwner,
  bindProgressBarSeek,
  formatTime
} from "./audioPlayer.js";

const BUCKET_STORAGE_KEY = "lucia_bucket_v1";

// --- LIGHTBOX COMPARTIDO ---
let lightboxPhotos = [];
let lightboxIndex = 0;

function renderLightboxFrame() {
  const modal = document.getElementById("lightboxModal");
  if (!modal || !lightboxPhotos.length) return;

  const photo = lightboxPhotos[lightboxIndex];
  const imgEl = document.getElementById("lightboxImg");
  const noteEl = document.getElementById("lightboxNote");
  const subEl = document.getElementById("lightboxSubnote");
  const countEl = document.getElementById("lightboxCounter");

  if (imgEl) {
    imgEl.src = photo.src;
    imgEl.alt = photo.note || "Recuerdo";
  }
  if (noteEl) noteEl.textContent = photo.note || "";
  if (subEl) subEl.textContent = photo.subnote || "";
  if (countEl) countEl.textContent = `${lightboxIndex + 1} / ${lightboxPhotos.length}`;
}

export function openLightbox(photosArray, startIndex = 0) {
  const modal = document.getElementById("lightboxModal");
  if (!modal || !Array.isArray(photosArray) || !photosArray.length) return;

  lightboxPhotos = photosArray;
  lightboxIndex = Math.max(0, Math.min(startIndex, photosArray.length - 1));
  renderLightboxFrame();
  modal.hidden = false;
}

export function closeLightbox() {
  const modal = document.getElementById("lightboxModal");
  if (modal) modal.hidden = true;
}

export function isLightboxOpen() {
  const modal = document.getElementById("lightboxModal");
  return Boolean(modal && !modal.hidden);
}

function stepLightbox(delta) {
  if (!lightboxPhotos.length) return;
  lightboxIndex = (lightboxIndex + delta + lightboxPhotos.length) % lightboxPhotos.length;
  renderLightboxFrame();
}

function initLightboxControls() {
  const modal = document.getElementById("lightboxModal");
  const closeBtn = document.getElementById("closeLightboxModal");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");

  if (!modal) return;

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => stepLightbox(-1));
  nextBtn?.addEventListener("click", () => stepLightbox(1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!isLightboxOpen()) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepLightbox(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepLightbox(1);
    }
  });
}

// --- JUEGOS PENDIENTES CON REPRODUCTOR UNIFICADO ---
function renderGamesToTry() {
  const container = document.getElementById("wishlistGamesList");
  if (!container) return;

  container.innerHTML = gamesToTryData
    .map((game, gIdx) => {
      const reverseClass = gIdx % 2 === 1 ? "is-reversed" : "";
      const tracks = game.player?.tracks || [];
      const firstTrack = tracks[0] || { name: "Sin pista", album: "" };

      return `
        <div class="wishlist-game-row reveal-item ${reverseClass}" data-game-index="${gIdx}">
          <div class="wishlist-game-media">
            <img
              src="${game.img}"
              alt="${game.title}"
              class="wishlist-game-img"
              onerror="this.style.display='none'"
            >
            <div class="wishlist-game-heading">
              <span class="eyebrow">${game.badge}</span>
              <h3>${game.title}</h3>
              <p class="body-text">${game.desc}</p>
            </div>
          </div>

          <div class="wishlist-game-player-col">
            <div class="nf-mp3-box game-inline-player">
              <div class="nf-mp3-top">
                <img
                  src="${game.player?.cover || game.img}"
                  alt="${firstTrack.name}"
                  class="nf-mp3-cover"
                  onerror="this.src='${game.img}'; this.onerror=null;"
                >
                <div class="nf-mp3-meta">
                  <div class="nf-mp3-track" data-role="track-title">${firstTrack.name}</div>
                  <div class="nf-mp3-album" data-role="track-album">${firstTrack.album}</div>
                </div>
                <canvas class="mp3-visualizer" data-role="visualizer" width="90" height="24" aria-hidden="true"></canvas>
                <button type="button" class="nf-mp3-play" data-role="play-btn" aria-label="Reproducir o pausar">▶</button>
              </div>
              <div class="nf-mp3-progress-row">
                <div class="nf-mp3-bar" data-role="progress-bar" title="Haz clic para saltar a otro segundo">
                  <div class="nf-mp3-bar-fill" data-role="bar-fill" style="width: 0%"></div>
                </div>
                <span class="nf-mp3-times" data-role="times">00:00 / 00:00</span>
              </div>
              ${
                tracks.length > 1
                  ? `<div class="nf-mp3-tracks">
                      ${tracks
                        .map(
                          (t, tIdx) => `
                          <button
                            type="button"
                            class="nf-track-pill ${tIdx === 0 ? "active" : ""}"
                            data-track-index="${tIdx}"
                          >${t.name}</button>`
                        )
                        .join("")}
                    </div>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".wishlist-game-row").forEach((row) => {
    const gIdx = parseInt(row.dataset.gameIndex, 10);
    const game = gamesToTryData[gIdx];
    const tracks = game.player?.tracks || [];
    if (!tracks.length) return;

    const ownerId = `wishlist-game-${gIdx}`;
    let currentTrackIdx = 0;

    const playBtn = row.querySelector('[data-role="play-btn"]');
    const barEl = row.querySelector('[data-role="progress-bar"]');
    const barFill = row.querySelector('[data-role="bar-fill"]');
    const timesEl = row.querySelector('[data-role="times"]');
    const canvasEl = row.querySelector('[data-role="visualizer"]');
    const trackTitle = row.querySelector('[data-role="track-title"]');
    const trackAlbum = row.querySelector('[data-role="track-album"]');
    const pills = row.querySelectorAll(".nf-track-pill");

    const updateTrackMetadata = (idx) => {
      currentTrackIdx = idx;
      const track = tracks[currentTrackIdx];
      if (trackTitle) trackTitle.textContent = track.name;
      if (trackAlbum) trackAlbum.textContent = track.album;
      pills.forEach((p, i) => p.classList.toggle("active", i === currentTrackIdx));
    };

    const setPlayUI = (playing) => {
      if (!playBtn) return;
      playBtn.textContent = playing ? "❚❚" : "▶";
      playBtn.classList.toggle("is-playing", playing);
    };

    const startTrack = (idx) => {
      updateTrackMetadata(idx);
      const track = tracks[currentTrackIdx];
      playTrack({
        src: track.src,
        owner: ownerId,
        meta: {
          title: track.name,
          artist: game.title
        },
        onCanvas: canvasEl,
        onPlayState: (playing) => setPlayUI(playing),
        onProgress: (current, duration, pct) => {
          if (barFill) barFill.style.width = `${pct}%`;
          if (timesEl) timesEl.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
        },
        onEnded: () => {
          if (currentTrackIdx + 1 < tracks.length) {
            startTrack(currentTrackIdx + 1);
          } else {
            if (barFill) barFill.style.width = "0%";
            if (timesEl) timesEl.textContent = "00:00 / 00:00";
            setPlayUI(false);
          }
        }
      });
    };

    bindProgressBarSeek(barEl, () => getCurrentAudioOwner() === ownerId);

    playBtn?.addEventListener("click", () => {
      if (getCurrentAudioOwner() === ownerId) {
        togglePlayPause();
      } else {
        startTrack(currentTrackIdx);
      }
    });

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const idx = parseInt(pill.dataset.trackIndex, 10);
        startTrack(idx);
      });
    });
  });
}

// --- POLAROIDS IMPRESAS ---
function renderPrintedPhotos() {
  const grid = document.getElementById("printedPhotosGrid");
  if (!grid) return;

  grid.innerHTML = printedPhotosData
    .map(
      (p, idx) => `
      <figure
        class="polaroid-item reveal-item"
        style="--rot: ${p.rot}"
        data-photo-index="${idx}"
        tabindex="0"
        role="button"
        aria-label="Ampliar foto: ${p.note}"
      >
        <img src="${p.src}" alt="${p.note}" loading="lazy">
        <figcaption class="polaroid-note">${p.note}</figcaption>
        <div class="polaroid-subnote">${p.subnote}</div>
      </figure>`
    )
    .join("");

  grid.querySelectorAll(".polaroid-item").forEach((card) => {
    const idx = parseInt(card.dataset.photoIndex, 10);
    card.addEventListener("click", () => openLightbox(printedPhotosData, idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(printedPhotosData, idx);
      }
    });
  });
}

// --- REVEAL SUAVE EN SCROLL ---
function setupExtrasReveal() {
  const viewExtras = document.getElementById("view-extras");
  const revealEls = document.querySelectorAll("#view-extras .reveal-item");
  if (!revealEls.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: window.innerWidth > 1024 ? viewExtras : null,
      threshold: 0.08
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

// --- BUCKET LIST INTERACTIVA ---
function loadBucketState() {
  try {
    const raw = localStorage.getItem(BUCKET_STORAGE_KEY);
    if (!raw) return defaultBucketList.map((item) => ({ ...item }));
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) {
      return defaultBucketList.map((item) => ({ ...item }));
    }
    return parsed;
  } catch {
    return defaultBucketList.map((item) => ({ ...item }));
  }
}

function saveBucketState(items) {
  try {
    localStorage.setItem(BUCKET_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors
  }
}

function initBucketList() {
  const listEl = document.getElementById("personalBucketList");
  const counterEl = document.getElementById("bucketCounter");
  const toggleFormBtn = document.getElementById("toggleAddBucketBtn");
  const addForm = document.getElementById("bucketAddForm");
  const titleInput = document.getElementById("bucketTitleInput");
  const noteInput = document.getElementById("bucketNoteInput");
  const resetBtn = document.getElementById("resetBucketBtn");

  if (!listEl) return;

  let items = loadBucketState();

  const renderBucket = (justCompletedIdx = -1) => {
    const doneCount = items.filter((i) => i.done).length;
    if (counterEl) {
      counterEl.textContent = `${doneCount} / ${items.length} completados`;
    }

    listEl.innerHTML = items
      .map(
        (item, idx) => `
        <li
          class="bucket-row ${item.done ? "done" : ""} ${idx === justCompletedIdx ? "just-completed" : ""}"
          data-bucket-index="${idx}"
          role="checkbox"
          aria-checked="${item.done ? "true" : "false"}"
          tabindex="0"
        >
          <span class="bucket-box">${item.done ? "✓" : ""}</span>
          <div class="bucket-text">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.subtitle || "Añadido a nuestra lista")}</span>
          </div>
          ${
            item.custom
              ? `<button type="button" class="bucket-delete-btn" data-delete-index="${idx}" aria-label="Eliminar plan personalizado" title="Eliminar plan">✕</button>`
              : ""
          }
        </li>`
      )
      .join("");

    listEl.querySelectorAll(".bucket-row").forEach((row) => {
      const idx = parseInt(row.dataset.bucketIndex, 10);
      const toggleItem = () => {
        const nowDone = !items[idx].done;
        items[idx].done = nowDone;
        saveBucketState(items);
        renderBucket(nowDone ? idx : -1);
      };
      row.addEventListener("click", toggleItem);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleItem();
        }
      });
    });

    listEl.querySelectorAll(".bucket-delete-btn").forEach((delBtn) => {
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const delIdx = parseInt(delBtn.dataset.deleteIndex, 10);
        items.splice(delIdx, 1);
        saveBucketState(items);
        renderBucket();
      });
    });
  };

  toggleFormBtn?.addEventListener("click", () => {
    if (!addForm) return;
    addForm.hidden = !addForm.hidden;
    if (!addForm.hidden) {
      titleInput?.focus();
    }
  });

  addForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = titleInput?.value.trim();
    const subtitle = noteInput?.value.trim();
    if (!title) return;

    items.push({
      id: `custom-${Date.now()}`,
      title,
      subtitle: subtitle || "Nuevo plan por cumplir juntos.",
      done: false,
      custom: true
    });
    saveBucketState(items);
    if (titleInput) titleInput.value = "";
    if (noteInput) noteInput.value = "";
    addForm.hidden = true;
    renderBucket();
  });

  resetBtn?.addEventListener("click", () => {
    items = defaultBucketList.map((item) => ({ ...item }));
    saveBucketState(items);
    renderBucket();
  });

  renderBucket();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function initExtras() {
  renderGamesToTry();
  renderPrintedPhotos();
  setupExtrasReveal();
  initBucketList();
  initLightboxControls();
}
