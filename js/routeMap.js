import { roadbookStagesData } from "./data/extrasData.js";

function computeDaysTogether() {
  const startDate = new Date(2021, 6, 27);
  const now = new Date();
  const diffMs = Math.max(0, now - startDate);
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

function getTulipSvg(type) {
  switch (type) {
    case "start":
      return `
        <svg viewBox="0 0 64 64" class="tulip-svg" aria-hidden="true">
          <circle cx="32" cy="48" r="5" fill="#171614" />
          <line x1="32" y1="43" x2="32" y2="16" stroke="#171614" stroke-width="3" stroke-linecap="round" />
          <polygon points="32,10 25,22 39,22" fill="#EC4E20" />
        </svg>`;
    case "junction":
      return `
        <svg viewBox="0 0 64 64" class="tulip-svg" aria-hidden="true">
          <circle cx="32" cy="50" r="4" fill="#171614" />
          <path d="M32 46 L32 30 L48 16" fill="none" stroke="#171614" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="16" y1="30" x2="32" y2="30" stroke="#171614" stroke-width="2" stroke-dasharray="3 3" opacity="0.45" />
          <polygon points="52,12 41,15 47,23" fill="#EC4E20" />
        </svg>`;
    case "detour":
      return `
        <svg viewBox="0 0 64 64" class="tulip-svg" aria-hidden="true">
          <circle cx="44" cy="14" r="4" fill="#171614" />
          <path d="M44 18 L44 36 L20 48" fill="none" stroke="#171614" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <polygon points="14,51 25,51 20,42" fill="#EC4E20" />
        </svg>`;
    case "finish":
    default:
      return `
        <svg viewBox="0 0 64 64" class="tulip-svg" aria-hidden="true">
          <line x1="14" y1="50" x2="50" y2="50" stroke="#171614" stroke-width="3" />
          <line x1="32" y1="50" x2="32" y2="26" stroke="#171614" stroke-width="3" />
          <rect x="20" y="12" width="12" height="10" fill="#171614" />
          <rect x="32" y="12" width="12" height="10" fill="#EC4E20" />
          <rect x="20" y="22" width="12" height="10" fill="#EC4E20" />
          <rect x="32" y="22" width="12" height="10" fill="#171614" />
        </svg>`;
  }
}

function renderStageDetail(stage) {
  const detailEl = document.getElementById("routeSpotDetail");
  if (!detailEl || !stage) return;

  detailEl.innerHTML = `
    ${
      stage.img
        ? `<img src="${stage.img}" alt="${stage.name}" class="roadbook-photo" style="--photo-pos: ${stage.pos || "center 18%"};">`
        : ""
    }
    <div class="roadbook-detail-head">
      <span class="roadbook-stage-tag">ETAPA ${stage.stage} · KM ${stage.kmTotal}</span>
      <span class="roadbook-coords">${stage.coords}</span>
    </div>
    <h3>${stage.name}</h3>
    <p class="roadbook-note">${stage.note}</p>
  `;
}

function renderRoadbook(hostEl) {
  if (!hostEl) return;

  hostEl.innerHTML = `
    <div class="roadbook-table-head">
      <span>KM TOT / PARC</span>
      <span>TULIPA</span>
      <span>CONTROL DE RUTA</span>
    </div>
    <div class="roadbook-rows">
      ${roadbookStagesData
        .map(
          (stage, idx) => `
          <button
            type="button"
            class="roadbook-row ${idx === 0 ? "is-active" : ""}"
            data-stage-id="${stage.id}"
          >
            <div class="rb-km-col">
              <strong>${stage.kmTotal}</strong>
              <span>+${stage.kmPartial}</span>
            </div>
            <div class="rb-tulip-col">
              ${getTulipSvg(stage.tulip)}
            </div>
            <div class="rb-info-col">
              <span class="rb-stage-num">ETAPA ${stage.stage} · ${stage.coords}</span>
              <strong>${stage.name}</strong>
            </div>
          </button>`
        )
        .join("")}
    </div>
  `;

  const rows = hostEl.querySelectorAll(".roadbook-row");
  const selectStage = (stageId) => {
    const found = roadbookStagesData.find((s) => s.id === stageId);
    if (!found) return;
    rows.forEach((r) => r.classList.toggle("is-active", r.dataset.stageId === stageId));
    renderStageDetail(found);
  };

  rows.forEach((row) => {
    row.addEventListener("click", () => selectStage(row.dataset.stageId));
  });

  renderStageDetail(roadbookStagesData[0]);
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
  const roadbookHost = document.getElementById("routeSvgHost");
  const daysBadge = document.getElementById("routeDaysBadge");

  if (!openBtn || !modal) return;

  let rendered = false;

  openBtn.addEventListener("click", () => {
    if (!rendered) {
      renderRoadbook(roadbookHost);
      rendered = true;
    }
    if (daysBadge) {
      daysBadge.textContent = `${computeDaysTogether()} DÍAS · 39°28'N 6°22'W → 39°28'N 0°22'W · 576 KM`;
    }
    modal.hidden = false;
  });

  closeBtn?.addEventListener("click", closeRouteModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeRouteModal();
  });
}
