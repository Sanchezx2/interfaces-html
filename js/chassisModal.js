import { chassisCertificateData } from "./data/workshop.js";
import { mountEngine3D, pauseEngineLoop } from "./engine3d.js";

function computeDaysSinceDelivery() {
  const startDate = new Date(2021, 6, 27);
  const now = new Date();
  const diffMs = Math.max(0, now - startDate);
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

function renderChassisSpec(hostEl) {
  if (!hostEl) return;
  const days = computeDaysSinceDelivery();

  hostEl.innerHTML = `
    <div class="cert-grid">
      <div class="cert-table-col">
        <div class="cert-stamp-head">
          <span class="cert-badge">CERTIFICADO DE AUTENTICIDAD</span>
          <span class="cert-live-days">${days} DÍAS EN RUTA</span>
        </div>

        <dl class="cert-specs">
          <div><dt>N.º CHASIS</dt><dd>${chassisCertificateData.chassisNo}</dd></div>
          <div><dt>ENTREGA</dt><dd>${chassisCertificateData.deliveryDate}</dd></div>
          <div><dt>BASE A</dt><dd>${chassisCertificateData.baseA}</dd></div>
          <div><dt>BASE B</dt><dd>${chassisCertificateData.baseB}</dd></div>
          <div><dt>DISTANCIA</dt><dd>${chassisCertificateData.distance}</dd></div>
          <div><dt>ESTADO</dt><dd class="is-accent">EN RUTA</dd></div>
        </dl>

        <div class="cert-dedication">
          <span class="cert-ded-label">NOTA DE PRODUCCIÓN</span>
          <p>${chassisCertificateData.dedication}</p>
        </div>
      </div>

      <figure class="cert-photo-frame">
        <div class="cert-photo-mat">
          <img
            src="${chassisCertificateData.photo}"
            alt="${chassisCertificateData.photoCaption}"
            style="--cert-focus: ${chassisCertificateData.photoFocus || "50% 28%"};"
          >
        </div>
        <figcaption>${chassisCertificateData.photoCaption}</figcaption>
      </figure>
    </div>
  `;
}

export function isChassisModalOpen() {
  const modal = document.getElementById("chassisModal");
  return Boolean(modal && !modal.hidden);
}

export function closeChassisModal() {
  const modal = document.getElementById("chassisModal");
  if (!modal) return;
  modal.hidden = true;
  pauseEngineLoop();
}

export function initChassisModal() {
  const openBtn = document.getElementById("chassisPlateBtn");
  const modal = document.getElementById("chassisModal");
  const closeBtn = document.getElementById("closeChassisModal");
  const tabButtons = document.querySelectorAll(".chassis-tab-btn");
  const specPanel = document.getElementById("chassisTabSpec");
  const enginePanel = document.getElementById("chassisTabEngine");
  const motorCanvas = document.getElementById("motor-canvas");
  const rpmSlider = document.getElementById("rpmSlider");
  const rpmReadout = document.getElementById("rpmReadout");

  if (!openBtn || !modal) return;

  let activeTab = "spec";

  const switchTab = (tabId) => {
    activeTab = tabId;
    tabButtons.forEach((b) => b.classList.toggle("active", b.dataset.chassisTab === tabId));

    if (tabId === "spec") {
      if (specPanel) specPanel.hidden = false;
      if (enginePanel) enginePanel.hidden = true;
      pauseEngineLoop();
    } else {
      if (specPanel) specPanel.hidden = true;
      if (enginePanel) enginePanel.hidden = false;
      mountEngine3D(motorCanvas, rpmSlider, rpmReadout);
    }
  };

  openBtn.addEventListener("click", () => {
    renderChassisSpec(specPanel);
    switchTab("spec");
    modal.hidden = false;
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.chassisTab));
  });

  closeBtn?.addEventListener("click", closeChassisModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeChassisModal();
  });
}
