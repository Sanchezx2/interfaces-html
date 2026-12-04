import { initNavigation, navigateToSala } from "./navigation.js";
import { initOdometer } from "./odometer.js";
import { initCatalog } from "./catalog.js";
import { initFototeca, isLightboxOpen, closeLightbox } from "./fototeca.js";
import { initWorkshop } from "./workshop.js";
import { initChassisModal, isChassisModalOpen, closeChassisModal } from "./chassisModal.js";
import { initCarRadio } from "./carRadio.js";
import { getMasterVolume, setMasterVolume, togglePlayPause } from "./audioPlayer.js";
import { showToast } from "./toast.js";

initNavigation();
initOdometer();
initCatalog();
initFototeca();
initWorkshop();
initChassisModal();
initCarRadio();

const enterCatalogBtn = document.getElementById("enterCatalogBtn");
enterCatalogBtn?.addEventListener("click", () => {
  navigateToSala("sala-catalogo");
});

const volumeSlider = document.getElementById("globalVolume");
const volumePct = document.getElementById("globalVolumePct");

if (volumeSlider) {
  const applyVolume = (val) => {
    const num = Math.min(1, Math.max(0, parseFloat(val)));
    setMasterVolume(num);
    if (volumePct) {
      volumePct.textContent = `${Math.round(num * 100)}%`;
    }
  };

  const savedVol = getMasterVolume();
  volumeSlider.value = String(savedVol);
  applyVolume(savedVol);

  volumeSlider.addEventListener("input", (e) => {
    applyVolume(e.target.value);
  });
}

const downloadBtn = document.getElementById("downloadBtn");
downloadBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  showToast("En cuanto compile el reproductor en C++ en tu portátil, aquí tendrás el instalador listo ♥");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (isLightboxOpen()) {
      closeLightbox();
      return;
    }
    if (isChassisModalOpen()) {
      closeChassisModal();
      return;
    }
  }

  if (e.code === "Space") {
    const activeTag = document.activeElement?.tagName;
    if (["INPUT", "TEXTAREA", "BUTTON", "A", "SELECT"].includes(activeTag)) return;
    if (isLightboxOpen() || isChassisModalOpen()) return;
    e.preventDefault();
    togglePlayPause();
  }
});

// Registro PWA
if ("serviceWorker" in navigator && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
