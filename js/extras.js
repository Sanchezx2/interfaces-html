import { gamesToTryData, printedPhotosData, defaultBucketList } from "./data/extrasData.js";
import {
  playTrack,
  togglePlayPause,
  getCurrentAudioOwner,
  subscribeAudioState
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

// --- JUEGOS PENDIENTES CON CARGA DIRECTA EN RADIO ---
function renderGamesToTry() {
  const container = document.getElementById("wishlistGamesList");
  if (!container) return;

  container.innerHTML = gamesToTryData
    .map((game, gIdx) => {
      const tracks = game.player?.tracks || [];
      const firstTrack = tracks[0] || { name: "Sin pista", album: "" };
      const catCode = `CAT. ${String(gIdx + 1).padStart(2, "0")}`;

      return `
        <article class="wishlist-game-row reveal-item" data-game-index="${gIdx}">
          <div class="wishlist-game-media">
            <img
              src="${game.img}"
              alt="${game.title}"
              class="wishlist-game-img"
              onerror="this.style.display='none'"
            >
          </div>

          <div class="wishlist-game-heading">
            <div class="wishlist-game-meta-top">
              <span class="cat-serial">${catCode}</span>
              <span class="eyebrow">${game.badge}</span>
            </div>
            <h3>${game.title}</h3>
            <p class="body-text">${game.desc}</p>
          </div>

          <div class="wishlist-game-radio-col">
            <div class="radio-load-track" data-role="track-title">${firstTrack.name}</div>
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
            <button type="button" class="radio-load-btn" data-role="load-radio-btn">
              <span class="radio-load-led" aria-hidden="true"></span>
              <span data-role="load-radio-label">▶ CARGAR EN RADIO</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  const rowRefs = [];

  container.querySelectorAll(".wishlist-game-row").forEach((row) => {
    const gIdx = parseInt(row.dataset.gameIndex, 10);
    const game = gamesToTryData[gIdx];
    const tracks = game.player?.tracks || [];
    if (!tracks.length) return;

    const ownerId = `wishlist-game-${gIdx}`;
    let currentTrackIdx = 0;

    const loadBtn = row.querySelector('[data-role="load-radio-btn"]');
    const loadLabel = row.querySelector('[data-role="load-radio-label"]');
    const trackTitle = row.querySelector('[data-role="track-title"]');
    const pills = row.querySelectorAll(".nf-track-pill");

    const updateTrackMetadata = (idx) => {
      currentTrackIdx = idx;
      const track = tracks[currentTrackIdx];
      if (trackTitle) trackTitle.textContent = track.name;
      pills.forEach((p, i) => p.classList.toggle("active", i === currentTrackIdx));
    };

    const setRowPlayingUI = (playing) => {
      if (!loadBtn || !loadLabel) return;
      loadBtn.classList.toggle("is-active", playing);
      loadLabel.textContent = playing ? "❚❚ EN RADIO" : "▶ CARGAR EN RADIO";
    };

    const startTrack = (idx) => {
      updateTrackMetadata(idx);
      const track = tracks[currentTrackIdx];
      playTrack({
        src: track.src,
        owner: ownerId,
        meta: {
          title: track.name,
          artist: game.title,
          album: track.album,
          cover: game.player?.cover || game.img
        },
        onPrev: tracks.length > 1 ? () => startTrack((currentTrackIdx - 1 + tracks.length) % tracks.length) : null,
        onNext: tracks.length > 1 ? () => startTrack((currentTrackIdx + 1) % tracks.length) : null,
        onEnded: () => {
          if (currentTrackIdx + 1 < tracks.length) {
            startTrack(currentTrackIdx + 1);
          } else {
            setRowPlayingUI(false);
          }
        }
      });
    };

    loadBtn?.addEventListener("click", () => {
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

    rowRefs.push({ ownerId, setRowPlayingUI });
  });

  subscribeAudioState((state) => {
    rowRefs.forEach(({ ownerId, setRowPlayingUI }) => {
      setRowPlayingUI(state.owner === ownerId && state.playing);
    });
  });
}

// --- POLAROIDS IMPRESAS CON FILTROS ---
const POLAROID_FILTERS = [
  { id: "todas", label: "TODO" },
  { id: "conciertos", label: "CONCIERTOS" },
  { id: "comida", label: "COMIDA" },
  { id: "nosotros", label: "NOSOTROS" }
];

let activePolaroidFilter = "todas";

function renderPrintedPhotos() {
  const filtersHost = document.getElementById("polaroidFilters");
  const grid = document.getElementById("printedPhotosGrid");
  if (!grid) return;

  if (filtersHost && !filtersHost.dataset.bound) {
    filtersHost.dataset.bound = "1";
    filtersHost.innerHTML = POLAROID_FILTERS.map((f) => {
      const count =
        f.id === "todas"
          ? printedPhotosData.length
          : printedPhotosData.filter((p) => p.tag === f.id).length;
      return `
        <button
          type="button"
          class="polaroid-filter-btn ${f.id === activePolaroidFilter ? "active" : ""}"
          data-filter="${f.id}"
        >${f.label} <span class="filter-count">[${count}]</span></button>`;
    }).join("");

    filtersHost.querySelectorAll(".polaroid-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePolaroidFilter = btn.dataset.filter;
        filtersHost.querySelectorAll(".polaroid-filter-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderPrintedPhotos();
      });
    });
  }

  const filteredPhotos =
    activePolaroidFilter === "todas"
      ? printedPhotosData
      : printedPhotosData.filter((p) => p.tag === activePolaroidFilter);

  grid.innerHTML = filteredPhotos
    .map(
      (p, idx) => `
      <figure
        class="polaroid-item reveal-item is-visible"
        style="--rot: ${p.rot}"
        data-photo-index="${idx}"
        tabindex="0"
        role="button"
        aria-label="Ampliar foto: ${p.note}"
      >
        <div class="polaroid-frame-code">#${String(idx + 1).padStart(2, "0")} // 35MM</div>
        <img src="${p.src}" alt="${p.note}" loading="lazy">
        <figcaption class="polaroid-note">${p.note}</figcaption>
        <div class="polaroid-subnote">${p.subnote}</div>
      </figure>`
    )
    .join("");

  grid.querySelectorAll(".polaroid-item").forEach((card) => {
    const idx = parseInt(card.dataset.photoIndex, 10);
    card.addEventListener("click", () => openLightbox(filteredPhotos, idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(filteredPhotos, idx);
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

// --- BUCKET LIST EN HOJA DE PAPEL ---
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
      counterEl.textContent = `${doneCount} / ${items.length} COMPLETADOS`;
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
            <span>${escapeHtml(item.subtitle || "")}</span>
          </div>
          ${
            item.custom
              ? `<button type="button" class="bucket-delete-btn" data-delete-index="${idx}" aria-label="Eliminar plan" title="Eliminar">✕</button>`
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
      subtitle: subtitle || "",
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
