import { CATALOG_CATEGORIES, catalogData } from "./data/catalog.js";
import {
  playTrack,
  togglePlayPause,
  getCurrentAudioOwner,
  subscribeAudioState,
  getAudioState,
  isAutoAdvanceEnabled,
  isShuffleEnabled
} from "./audioPlayer.js";
import { openLightbox } from "./fototeca.js";

let viewedCategory = CATALOG_CATEGORIES[0].id;
let viewedIndex = 0;
let searchQuery = "";
let panelCycleTimer = null;

function stopPanelCycle() {
  if (panelCycleTimer !== null) {
    clearInterval(panelCycleTimer);
    panelCycleTimer = null;
  }
}

const shuffleHistory = [];
const shufflePlayedByCategory = new Map();

function pickRandomCategoryTrack(category, currentEntryIdx, currentTrackIdx) {
  const entries = catalogData[category] || [];
  const all = [];
  entries.forEach((entry, eIdx) => {
    const tList = entry?.player?.tracks || [];
    tList.forEach((_, tIdx) => {
      all.push({ entryIdx: eIdx, trackIdx: tIdx });
    });
  });

  if (all.length <= 1) {
    return { entryIdx: currentEntryIdx, trackIdx: currentTrackIdx };
  }

  let playedSet = shufflePlayedByCategory.get(category);
  if (!playedSet) {
    playedSet = new Set();
    shufflePlayedByCategory.set(category, playedSet);
  }

  const currentKey = `${currentEntryIdx}:${currentTrackIdx}`;
  playedSet.add(currentKey);

  let pool = all.filter((item) => !playedSet.has(`${item.entryIdx}:${item.trackIdx}`));
  if (pool.length === 0) {
    playedSet.clear();
    playedSet.add(currentKey);
    pool = all.filter((item) => `${item.entryIdx}:${item.trackIdx}` !== currentKey);
  }

  return pool[Math.floor(Math.random() * pool.length)];
}

function makeOwnerId(category, entryId, trackIdx) {
  return `cat:${category}:${entryId}:${trackIdx}`;
}

function parseOwnerId(owner) {
  if (typeof owner !== "string" || !owner.startsWith("cat:")) return null;
  const parts = owner.split(":");
  if (parts.length !== 4) return null;
  return {
    category: parts[1],
    entryId: parts[2],
    trackIdx: parseInt(parts[3], 10)
  };
}

function playCatalogEntryTrack(category, entryIdx, trackIdx) {
  const entries = catalogData[category] || [];
  const entry = entries[entryIdx];
  const tracks = entry?.player?.tracks || [];
  const track = tracks[trackIdx];
  if (!entry || !track) return;

  const ownerId = makeOwnerId(category, entry.id, trackIdx);

  const stepQueue = (delta) => {
    if (isShuffleEnabled()) {
      if (delta > 0) {
        shuffleHistory.push({ category, entryIdx, trackIdx });
        if (shuffleHistory.length > 60) shuffleHistory.shift();
        const nextPick = pickRandomCategoryTrack(category, entryIdx, trackIdx);
        playCatalogEntryTrack(category, nextPick.entryIdx, nextPick.trackIdx);
      } else if (shuffleHistory.length > 0) {
        const prevPick = shuffleHistory.pop();
        playCatalogEntryTrack(prevPick.category, prevPick.entryIdx, prevPick.trackIdx);
      } else {
        const fallbackPick = pickRandomCategoryTrack(category, entryIdx, trackIdx);
        playCatalogEntryTrack(category, fallbackPick.entryIdx, fallbackPick.trackIdx);
      }
      return;
    }

    if (delta > 0) {
      if (trackIdx + 1 < tracks.length) {
        playCatalogEntryTrack(category, entryIdx, trackIdx + 1);
      } else {
        const nextEntryIdx = (entryIdx + 1) % entries.length;
        playCatalogEntryTrack(category, nextEntryIdx, 0);
      }
    } else {
      if (trackIdx > 0) {
        playCatalogEntryTrack(category, entryIdx, trackIdx - 1);
      } else {
        const prevEntryIdx = (entryIdx - 1 + entries.length) % entries.length;
        const prevTracks = entries[prevEntryIdx]?.player?.tracks || [];
        const prevLastIdx = Math.max(0, prevTracks.length - 1);
        playCatalogEntryTrack(category, prevEntryIdx, prevLastIdx);
      }
    }
  };

  const nextEntry = entries[(entryIdx + 1) % entries.length];
  const nextLabel =
    trackIdx + 1 < tracks.length
      ? `NEXT → ${tracks[trackIdx + 1].name}`
      : nextEntry
        ? `NEXT → ${nextEntry.label}`
        : "";

  playTrack({
    src: track.src,
    owner: ownerId,
    meta: {
      title: track.name,
      artist: entry.label,
      album: track.album,
      cover: track.cover || entry.player?.cover || entry.image,
      nextLabel
    },
    onPrev: () => stepQueue(-1),
    onNext: () => stepQueue(1),
    onEnded: () => {
      if (isAutoAdvanceEnabled()) {
        stepQueue(1);
      }
    }
  });
}

function syncCatalogLiveIndicators(state) {
  const parsed = parseOwnerId(state.owner);

  // Indicador en índice lateral
  document.querySelectorAll("#catalogList .catalog-list-item").forEach((btn) => {
    const isThisEntry =
      parsed &&
      parsed.category === btn.dataset.category &&
      parsed.entryId === btn.dataset.entryId;
    btn.classList.toggle("is-playing-entry", Boolean(isThisEntry && state.playing));
  });

  // Indicadores en lista de pistas de la ficha visible
  const entries = catalogData[viewedCategory] || [];
  const activeEntry = entries[viewedIndex];
  if (!activeEntry) return;

  document.querySelectorAll("#catalogTracksList .catalog-track-row").forEach((row) => {
    const tIdx = parseInt(row.dataset.trackIdx, 10);
    const rowOwner = makeOwnerId(viewedCategory, activeEntry.id, tIdx);
    const isLoaded = state.owner === rowOwner;
    const isPlaying = isLoaded && state.playing;
    const btn = row.querySelector(".track-radio-btn");
    const label = row.querySelector(".track-radio-label");

    row.classList.toggle("is-loaded", isLoaded);
    row.classList.toggle("is-playing", isPlaying);

    if (btn && label) {
      btn.classList.toggle("is-active", isPlaying);
      label.textContent = isPlaying ? "❚❚ EN RADIO" : isLoaded ? "▶ REANUDAR" : "▶ RADIO";
    }
  });

  // Actualizar cita/nota dinámica solo si esta ficha es la que está sonando
  if (parsed && parsed.category === viewedCategory && parsed.entryId === activeEntry.id) {
    const track = activeEntry.player?.tracks?.[parsed.trackIdx];
    const quoteEl = document.getElementById("catalogQuote");
    const descEl = document.getElementById("catalogDesc");
    if (track?.quote && quoteEl) {
      quoteEl.textContent = track.quote;
      quoteEl.hidden = false;
    }
    if (track?.note && descEl) descEl.textContent = track.note;
  }
}

function renderCatalogList() {
  const listEl = document.getElementById("catalogList");
  if (!listEl) return;

  const entries = catalogData[viewedCategory] || [];
  if (viewedIndex >= entries.length) viewedIndex = 0;

  const q = searchQuery.trim().toLowerCase();
  const filtered = entries
    .map((entry, idx) => ({ entry, idx }))
    .filter(({ entry }) => {
      if (!q) return true;
      const inMeta =
        entry.label.toLowerCase().includes(q) ||
        entry.title.toLowerCase().includes(q) ||
        (entry.subtitle || "").toLowerCase().includes(q);
      if (inMeta) return true;
      return (entry.player?.tracks || []).some(
        (t) =>
          (t.name || "").toLowerCase().includes(q) ||
          (t.album || "").toLowerCase().includes(q)
      );
    });

  if (filtered.length === 0) {
    const safeQuery = searchQuery.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));
    listEl.innerHTML = `<div class="catalog-empty-state">Sin resultados para “${safeQuery}”</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map(
      ({ entry, idx }) => `
      <button
        type="button"
        class="catalog-list-item ${idx === viewedIndex ? "active" : ""}"
        data-index="${idx}"
        data-category="${viewedCategory}"
        data-entry-id="${entry.id}"
      >
        <span class="cat-item-num">${String(idx + 1).padStart(2, "0")}</span>
        <span class="cat-item-name">${entry.label}</span>
        <span class="cat-item-count">${entry.player?.tracks?.length || 0}</span>
        <span class="cat-item-led" aria-hidden="true"></span>
      </button>`
    )
    .join("");

  listEl.querySelectorAll(".catalog-list-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      viewedIndex = parseInt(btn.dataset.index, 10);
      renderCatalogList();
      renderCatalogStage();
    });
  });

  syncCatalogLiveIndicators(getAudioState());
}

function renderCatalogStage() {
  stopPanelCycle();

  const stageEl = document.getElementById("catalogStage");
  const entries = catalogData[viewedCategory] || [];
  const entry = entries[viewedIndex];
  if (!stageEl || !entry) return;

  const tracks = entry.player?.tracks || [];
  const isCover = entry.mediaType === "cover";
  const hasPanels = Array.isArray(entry.panels) && entry.panels.length > 1;

  const mediaBoxMarkup = hasPanels
    ? `<div class="catalog-media-box is-panels ${entry.panels.length === 2 ? "is-two-panels" : ""}" id="catalogPanelsBox">
        ${entry.panels
          .map(
            (p, i) => `
            <button
              type="button"
              class="catalog-panel-strip ${i === 0 ? "is-active" : ""}"
              data-panel-idx="${i}"
              aria-pressed="${i === 0}"
              aria-label="${p.alt || `${entry.label} · Imagen ${i + 1}`}"
            >
              <img
                src="${p.src}"
                alt="${p.alt || `${entry.title} ${i + 1}`}"
                style="--panel-focus: ${p.focus || "50% 30%"};"
              >
              <span class="catalog-panel-scrim" aria-hidden="true"></span>
              <span class="catalog-panel-num">${String(i + 1).padStart(2, "0")}</span>
              <span class="catalog-panel-bar" aria-hidden="true"></span>
            </button>`
          )
          .join("")}
      </div>`
    : `<div class="catalog-media-box ${isCover ? "is-cover" : "is-cutout"}">
        <span class="catalog-watermark" aria-hidden="true">${entry.label}</span>
        <img
          src="${entry.image}"
          alt="${entry.title}"
          style="--media-focus: ${entry.focus || "50% 20%"};"
        >
      </div>`;

  stageEl.innerHTML = `
    <div class="catalog-stage-bg" ${entry.bgImg ? `style="background-image: url('${entry.bgImg}')"` : ""}></div>

    <div class="catalog-stage-grid">
      <div class="catalog-info-col">
        <div class="catalog-meta-line">
          <span class="eyebrow">${entry.subtitle}</span>
          <span class="catalog-index-code">FICH. ${String(viewedIndex + 1).padStart(2, "0")} / ${String(entries.length).padStart(2, "0")}</span>
        </div>

        <h2 class="catalog-title">${entry.title}</h2>
        <p class="body-text catalog-desc" id="catalogDesc">${entry.desc}</p>

        <blockquote class="catalog-quote-block">
          <p class="catalog-quote" id="catalogQuote" ${entry.quote ? "" : "hidden"}>${entry.quote || ""}</p>
          <span class="catalog-tag">${entry.tag}</span>
        </blockquote>

        ${
          entry.gallery && entry.gallery.length > 0
            ? `<div class="catalog-concert-strip" id="catalogGalleryStrip">
                ${entry.gallery
                  .map((item, i) => {
                    const src = typeof item === "string" ? item : item.src;
                    const focus = typeof item === "string" ? "50% 25%" : (item.focus || "50% 25%");
                    return `
                    <button type="button" class="concert-thumb" data-gallery-idx="${i}" aria-label="Ampliar foto ${i + 1}">
                      <img src="${src}" alt="Concierto ${entry.label} ${i + 1}" style="--thumb-focus: ${focus};">
                    </button>`;
                  })
                  .join("")}
              </div>`
            : ""
        }
      </div>

      <div class="catalog-visual-col">
        ${mediaBoxMarkup}
      </div>
    </div>

    <div class="catalog-tracks-section">
      <div class="catalog-tracks-head">
        <span>PISTAS DE LA FICHA (${tracks.length})</span>
        <span>PULSA PARA CARGAR EN LA RADIO BLAUPUNKT</span>
      </div>
      <div class="catalog-tracks-list" id="catalogTracksList">
        ${tracks
          .map(
            (t, tIdx) => `
            <div class="catalog-track-row" data-track-idx="${tIdx}">
              <div class="track-row-left">
                <span class="track-num">${String(tIdx + 1).padStart(2, "0")}</span>
                <div class="track-meta">
                  <strong>${t.name}</strong>
                  <span>${t.album}</span>
                </div>
              </div>
              <button type="button" class="track-radio-btn" data-track-idx="${tIdx}">
                <span class="track-radio-led" aria-hidden="true"></span>
                <span class="track-radio-label">▶ RADIO</span>
              </button>
            </div>`
          )
          .join("")}
      </div>
    </div>
  `;

  if (hasPanels) {
    const panelsBox = document.getElementById("catalogPanelsBox");
    const strips = panelsBox ? Array.from(panelsBox.querySelectorAll(".catalog-panel-strip")) : [];
    let activePanel = 0;
    let hoverIntentTimer = null;

    const clearHoverIntent = () => {
      if (hoverIntentTimer !== null) {
        clearTimeout(hoverIntentTimer);
        hoverIntentTimer = null;
      }
    };

    const setActivePanel = (idx) => {
      activePanel = idx;
      strips.forEach((s, i) => {
        const isCurrent = i === idx;
        s.classList.toggle("is-active", isCurrent);
        s.setAttribute("aria-pressed", String(isCurrent));
        const bar = s.querySelector(".catalog-panel-bar");
        if (bar && isCurrent) {
          bar.style.animation = "none";
          void bar.offsetWidth;
          bar.style.animation = "";
        }
      });
    };

    const startCycle = () => {
      stopPanelCycle();
      panelsBox?.classList.remove("is-paused");
      if (strips.length < 2) return;
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
      panelCycleTimer = setInterval(() => {
        if (!document.body.contains(panelsBox)) {
          stopPanelCycle();
          return;
        }
        setActivePanel((activePanel + 1) % strips.length);
      }, 5800);
    };

    strips.forEach((strip, idx) => {
      strip.addEventListener("click", () => {
        clearHoverIntent();
        setActivePanel(idx);
      });
      strip.addEventListener("mouseenter", () => {
        clearHoverIntent();
        hoverIntentTimer = setTimeout(() => setActivePanel(idx), 120);
      });
      strip.addEventListener("mouseleave", clearHoverIntent);
      strip.addEventListener("focus", () => {
        clearHoverIntent();
        setActivePanel(idx);
      });
    });

    panelsBox?.addEventListener("mouseenter", () => {
      stopPanelCycle();
      panelsBox.classList.add("is-paused");
    });
    panelsBox?.addEventListener("mouseleave", () => {
      clearHoverIntent();
      startCycle();
    });
    startCycle();
  }

  if (entry.gallery && entry.gallery.length > 0) {
    const galleryItems = entry.gallery.map((item, i) => {
      const src = typeof item === "string" ? item : item.src;
      const note = (typeof item === "object" && item.note) || `${entry.label} · Foto ${i + 1}`;
      const subnote = (typeof item === "object" && item.subnote) || "Recuerdo de concierto";
      return { src, note, subnote };
    });
    stageEl.querySelectorAll(".concert-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        openLightbox(galleryItems, parseInt(thumb.dataset.galleryIdx, 10));
      });
    });
  }

  stageEl.querySelectorAll(".track-radio-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tIdx = parseInt(btn.dataset.trackIdx, 10);
      const targetOwner = makeOwnerId(viewedCategory, entry.id, tIdx);
      if (getCurrentAudioOwner() === targetOwner) {
        togglePlayPause();
      } else {
        playCatalogEntryTrack(viewedCategory, viewedIndex, tIdx);
      }
    });
  });

  syncCatalogLiveIndicators(getAudioState());
}

export function initCatalog() {
  const tabsHost = document.getElementById("catalogTabs");
  const searchInput = document.getElementById("catalogSearchInput");
  if (!tabsHost) return;

  tabsHost.innerHTML = CATALOG_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="catalog-tab ${cat.id === viewedCategory ? "active" : ""}"
        data-category="${cat.id}"
      >${cat.label}</button>`
  ).join("");

  tabsHost.querySelectorAll(".catalog-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      viewedCategory = tab.dataset.category;
      viewedIndex = 0;
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      tabsHost.querySelectorAll(".catalog-tab").forEach((t) => {
        t.classList.toggle("active", t === tab);
      });
      renderCatalogList();
      renderCatalogStage();
    });
  });

  searchInput?.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderCatalogList();
  });

  subscribeAudioState(syncCatalogLiveIndicators);
  renderCatalogList();
  renderCatalogStage();
}
