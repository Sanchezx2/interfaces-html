import { PHOTO_FILTERS, photosData } from "./data/photos.js";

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

// --- POLAROIDS SX-70 UNIFORMES (1:1 SIN CINTA FALSA) ---
let activeFilter = "todas";

function renderPolaroids() {
  const filtersHost = document.getElementById("polaroidFilters");
  const grid = document.getElementById("printedPhotosGrid");
  if (!grid) return;

  if (filtersHost && !filtersHost.dataset.bound) {
    filtersHost.dataset.bound = "1";
    filtersHost.innerHTML = PHOTO_FILTERS.map((f) => {
      const count =
        f.id === "todas"
          ? photosData.length
          : photosData.filter((p) => p.tag === f.id).length;
      return `
        <button
          type="button"
          class="polaroid-filter-btn ${f.id === activeFilter ? "active" : ""}"
          data-filter="${f.id}"
        >${f.label} <span class="filter-count">[${count}]</span></button>`;
    }).join("");

    filtersHost.querySelectorAll(".polaroid-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        filtersHost.querySelectorAll(".polaroid-filter-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderPolaroids();
      });
    });
  }

  const filteredPhotos =
    activeFilter === "todas"
      ? photosData
      : photosData.filter((p) => p.tag === activeFilter);

  grid.innerHTML = filteredPhotos
    .map(
      (p, idx) => `
      <figure
        class="sx70-card"
        style="--photo-pos: ${p.focus || "50% 20%"};"
        data-photo-index="${idx}"
        tabindex="0"
        role="button"
        aria-label="Abrir foto completa: ${p.note}"
      >
        <div class="sx70-frame">
          <img src="${p.src}" alt="${p.note}" loading="lazy">
        </div>
        <figcaption class="sx70-caption">
          <span class="sx70-note">${p.note}</span>
          <div class="sx70-meta">
            <span>${p.subnote}</span>
            <span>#${String(idx + 1).padStart(2, "0")} · ${(p.tag || "archivo").toUpperCase()}</span>
          </div>
        </figcaption>
      </figure>`
    )
    .join("");

  grid.querySelectorAll(".sx70-card").forEach((card) => {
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

export function initFototeca() {
  renderPolaroids();
  initLightboxControls();
}
