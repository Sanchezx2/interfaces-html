import {
  gamesToTryData,
  printedPhotosData,
  rouletteCategoriesData,
  paddockPassesData
} from "./data/extrasData.js";
import {
  playTrack,
  togglePlayPause,
  getCurrentAudioOwner,
  subscribeAudioState,
  isAutoAdvanceEnabled
} from "./audioPlayer.js";
import { showToast } from "./toast.js";

const PADDOCK_STORAGE_KEY = "lucia_paddock_passes_v1";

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

// --- AVENTURAS PENDIENTES CON CARGA DIRECTA EN RADIO GLOBAL ---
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
      const nextIdx = (idx + 1) % tracks.length;
      const prevIdx = (idx - 1 + tracks.length) % tracks.length;
      const nextGame = gamesToTryData[(gIdx + 1) % gamesToTryData.length];

      playTrack({
        src: track.src,
        owner: ownerId,
        meta: {
          title: track.name,
          artist: game.title,
          album: track.album,
          cover: game.player?.cover || game.img,
          nextLabel: tracks.length > 1 && idx + 1 < tracks.length
            ? `NEXT → ${tracks[nextIdx].name}`
            : `NEXT → ${nextGame.title}`
        },
        onPrev: tracks.length > 1 ? () => startTrack(prevIdx) : null,
        onNext: tracks.length > 1 ? () => startTrack(nextIdx) : null,
        onEnded: () => {
          if (!isAutoAdvanceEnabled()) {
            setRowPlayingUI(false);
            return;
          }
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

// --- MURO EDITORIAL ASIMÉTRICO ---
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

  const isFiltered = activePolaroidFilter !== "todas";
  grid.classList.toggle("is-filtered", isFiltered);

  const filteredPhotos = isFiltered
    ? printedPhotosData.filter((p) => p.tag === activePolaroidFilter)
    : printedPhotosData;

  grid.innerHTML = filteredPhotos
    .map(
      (p, idx) => `
      <figure
        class="polaroid-item is-${p.layout || "portrait"} reveal-item is-visible"
        style="--rot: ${p.rot || "0deg"}; --aspect: ${p.aspect || "3 / 4"}; --photo-pos: ${p.pos || "center 20%"};"
        data-photo-index="${idx}"
        tabindex="0"
        role="button"
        aria-label="Ampliar foto: ${p.note}"
      >
        <div class="polaroid-frame-code">#${String(idx + 1).padStart(2, "0")} // 35MM</div>
        <div class="polaroid-img-wrap">
          <img src="${p.src}" alt="${p.note}" loading="lazy">
        </div>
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

// --- SELECTOR MECÁNICO DE PLANES (RULETA) ---
function initPlanRoulette() {
  const catsHost = document.getElementById("rouletteCats");
  const spinBtn = document.getElementById("spinRouletteBtn");
  const displayEl = document.getElementById("rouletteDisplay");
  const gearBadgeEl = document.getElementById("rouletteGearBadge");
  const titleEl = document.getElementById("rouletteResultTitle");
  const noteEl = document.getElementById("rouletteResultNote");

  if (!catsHost || !spinBtn || !titleEl || !noteEl) return;

  const keys = Object.keys(rouletteCategoriesData);
  let activeKey = keys[0];
  let spinning = false;
  let lastPickedIdx = -1;

  const renderCats = () => {
    catsHost.innerHTML = keys
      .map(
        (key) => `
        <button
          type="button"
          class="gear-btn ${key === activeKey ? "active" : ""}"
          data-roulette-cat="${key}"
        >${rouletteCategoriesData[key].label}</button>`
      )
      .join("");

    if (gearBadgeEl) {
      gearBadgeEl.textContent = `MARCHA ${rouletteCategoriesData[activeKey].gear}`;
    }

    catsHost.querySelectorAll(".gear-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (spinning) return;
        activeKey = btn.dataset.rouletteCat;
        lastPickedIdx = -1;
        renderCats();
        titleEl.textContent = `Modo: ${rouletteCategoriesData[activeKey].label}`;
        noteEl.textContent = "Pulsa la palanca para elegir propuesta al azar.";
      });
    });
  };

  spinBtn.addEventListener("click", () => {
    if (spinning) return;
    const pool = rouletteCategoriesData[activeKey]?.items || [];
    if (!pool.length) return;

    spinning = true;
    spinBtn.disabled = true;
    displayEl?.classList.add("is-spinning");

    let targetIdx = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && targetIdx === lastPickedIdx) {
      targetIdx = (targetIdx + 1) % pool.length;
    }
    lastPickedIdx = targetIdx;

    let step = 0;
    const totalSteps = 12;

    const runStep = () => {
      const sample = step < totalSteps ? pool[step % pool.length] : pool[targetIdx];
      titleEl.textContent = sample.title;
      noteEl.textContent = step < totalSteps ? "GIRANDO SELECTOR..." : sample.note;

      if (step < totalSteps) {
        step += 1;
        setTimeout(runStep, 45 + step * 10);
      } else {
        spinning = false;
        spinBtn.disabled = false;
        displayEl?.classList.remove("is-spinning");
      }
    };

    runStep();
  });

  renderCats();
}

// --- PASES DE PADDOCK (VALES DE UN SOLO USO CON LOCALSTORAGE) ---
function loadPassesState() {
  try {
    const raw = localStorage.getItem(PADDOCK_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function savePassesState(map) {
  try {
    localStorage.setItem(PADDOCK_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

function initPaddockPasses() {
  const grid = document.getElementById("couponsGrid");
  const secretResetBtn = document.getElementById("secretResetPassesBtn");
  if (!grid) return;

  let redeemedMap = loadPassesState();

  const renderPasses = (justStampedId = null) => {
    grid.innerHTML = paddockPassesData
      .map((pass) => {
        const redeemedDate = redeemedMap[pass.id];
        const isRedeemed = Boolean(redeemedDate);
        const stampClass = justStampedId === pass.id ? "just-stamped" : "";

        return `
          <article class="paddock-pass ${isRedeemed ? "is-redeemed" : ""} ${stampClass}">
            <div class="pass-head">
              <span class="pass-serial">${pass.id}</span>
              ${
                isRedeemed
                  ? `<span class="pass-stamp">CANJEADO · ${redeemedDate}</span>`
                  : `<span class="pass-status">1 USO · SIN CADUCIDAD</span>`
              }
            </div>
            <h3>${pass.title}</h3>
            <p class="pass-desc">${pass.desc}</p>
            <div class="pass-stub">
              <button
                type="button"
                class="pass-redeem-btn"
                data-pass-id="${pass.id}"
                ${isRedeemed ? "disabled" : ""}
              >
                ${isRedeemed ? `SELLADO EL ${redeemedDate}` : "CANJEAR PASE"}
              </button>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".pass-redeem-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.passId;
        if (redeemedMap[id]) return;

        const now = new Date();
        const dd = String(now.getDate()).padStart(2, "0");
        const mm = String(now.getMonth() + 1).padStart(2, "0");
        const yyyy = now.getFullYear();

        redeemedMap[id] = `${dd}.${mm}.${yyyy}`;
        savePassesState(redeemedMap);
        renderPasses(id);
        showToast(`Pase ${id} canjeado el ${redeemedMap[id]} ♥`);
      });
    });
  };

  // Botón discreto de doble pulsación en el pie para pruebas
  if (secretResetBtn) {
    let armedTimer = null;
    let armed = false;
    const defaultLabel = secretResetBtn.textContent;

    secretResetBtn.addEventListener("click", () => {
      if (!armed) {
        armed = true;
        secretResetBtn.textContent = "[PULSA OTRA VEZ PARA RESETEAR PASES]";
        clearTimeout(armedTimer);
        armedTimer = setTimeout(() => {
          armed = false;
          secretResetBtn.textContent = defaultLabel;
        }, 4000);
        return;
      }

      clearTimeout(armedTimer);
      armed = false;
      secretResetBtn.textContent = defaultLabel;
      redeemedMap = {};
      savePassesState(redeemedMap);
      renderPasses();
      showToast("Pases de paddock reiniciados.");
    });
  }

  renderPasses();
}

// --- REVEAL SUAVE EN SCROLL ---
function setupScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal-item");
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
    { threshold: 0.08 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

export function initExtras() {
  renderGamesToTry();
  renderPrintedPhotos();
  initPlanRoulette();
  initPaddockPasses();
  setupScrollReveal();
  initLightboxControls();
}
