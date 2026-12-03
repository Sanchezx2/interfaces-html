import { routeSpotsData } from "./data/extrasData.js";

function computeDaysTogether() {
  const startDate = new Date(2021, 6, 27);
  const now = new Date();
  const diffMs = Math.max(0, now - startDate);
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

function renderSpotDetail(spot) {
  const detailEl = document.getElementById("routeSpotDetail");
  if (!detailEl || !spot) return;

  detailEl.innerHTML = `
    ${
      spot.img
        ? `<img src="${spot.img}" alt="${spot.name}" class="route-spot-img">`
        : ""
    }
    <span class="eyebrow">${spot.tag}</span>
    <h3>${spot.name}</h3>
    <div class="route-spot-km">${spot.km}</div>
    <p class="body-text">${spot.note}</p>
  `;
}

function renderMapSvg(hostEl) {
  if (!hostEl) return;

  const caceres = routeSpotsData.find((s) => s.id === "caceres") || routeSpotsData[0];
  const madrid = routeSpotsData.find((s) => s.id === "madrid");
  const valencia = routeSpotsData.find((s) => s.id === "valencia") || routeSpotsData[1];

  const mainRoutePath = madrid
    ? `M ${caceres.x} ${caceres.y} Q ${(caceres.x + madrid.x) / 2} ${madrid.y - 16} ${madrid.x} ${madrid.y} T ${valencia.x} ${valencia.y}`
    : `M ${caceres.x} ${caceres.y} Q 255 180 ${valencia.x} ${valencia.y}`;

  hostEl.innerHTML = `
    <svg viewBox="0 0 500 420" class="iberia-svg" role="group" aria-label="Mapa estilizado Cáceres a Valencia">
      <defs>
        <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#67c3d8" />
          <stop offset="100%" stop-color="#e59a6c" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- Silueta estilizada Península Ibérica -->
      <path
        class="iberia-land"
        d="M 86 84 L 160 66 L 245 72 L 348 92 L 424 128 L 414 166 L 372 214 L 368 256 L 334 316 L 266 364 L 194 374 L 150 368 L 116 334 L 122 284 L 84 268 L 80 212 L 98 158 Z"
      />

      <!-- Cuadrícula decorativa -->
      <line x1="60" y1="210" x2="440" y2="210" class="map-grid-line" />
      <line x1="250" y1="40" x2="250" y2="390" class="map-grid-line" />

      <!-- Ruta luminosa Cáceres <-> Valencia -->
      <path d="${mainRoutePath}" class="route-line-base" />
      <path d="${mainRoutePath}" class="route-line-pulse" stroke="url(#routeGrad)" filter="url(#glow)" />

      <!-- Pines interactivos -->
      ${routeSpotsData
        .map(
          (spot, idx) => `
          <g
            class="map-pin ${idx === 0 ? "is-active" : ""}"
            data-spot-id="${spot.id}"
            tabindex="0"
            role="button"
            aria-label="Ver recuerdo de ${spot.name}"
          >
            <circle cx="${spot.x}" cy="${spot.y}" r="14" class="pin-halo" />
            <circle cx="${spot.x}" cy="${spot.y}" r="6" class="pin-core" />
            <text x="${spot.x}" y="${spot.y - 16}" class="pin-label">${spot.name.split(" · ")[0]}</text>
          </g>`
        )
        .join("")}
    </svg>
  `;

  const pins = hostEl.querySelectorAll(".map-pin");
  const selectSpot = (spotId) => {
    const found = routeSpotsData.find((s) => s.id === spotId);
    if (!found) return;
    pins.forEach((p) => p.classList.toggle("is-active", p.dataset.spotId === spotId));
    renderSpotDetail(found);
  };

  pins.forEach((pin) => {
    const id = pin.dataset.spotId;
    pin.addEventListener("click", () => selectSpot(id));
    pin.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectSpot(id);
      }
    });
  });

  renderSpotDetail(routeSpotsData[0]);
}

export function isRouteModalOpen() {
  const modal = document.getElementById("routeModal");
  return Boolean(modal && !modal.hidden);
}

export function closeRouteModal() {
  const modal = document.getElementById("routeModal");
  if (modal) modal.hidden = true;
}

export function initRouteModal() {
  const openBtn = document.getElementById("routePill");
  const modal = document.getElementById("routeModal");
  const closeBtn = document.getElementById("closeRouteModal");
  const svgHost = document.getElementById("routeSvgHost");
  const daysBadge = document.getElementById("routeDaysBadge");

  if (!openBtn || !modal) return;

  let rendered = false;

  openBtn.addEventListener("click", () => {
    if (!rendered) {
      renderMapSvg(svgHost);
      rendered = true;
    }
    if (daysBadge) {
      daysBadge.textContent = `${computeDaysTogether()} días en ruta · ~580 km`;
    }
    modal.hidden = false;
  });

  closeBtn?.addEventListener("click", closeRouteModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeRouteModal();
  });
}
