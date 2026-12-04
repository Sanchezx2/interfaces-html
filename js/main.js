import { initNavigation, navigateToView } from "./navigation.js";
import { initOdometer } from "./odometer.js";
import { initShowcase, navigateShowcaseSlide, isCinemaMode, exitCinemaMode } from "./showcase.js";
import { initExtras, isLightboxOpen, closeLightbox } from "./extras.js";
import { initEngineModal, isEngineModalOpen, closeEngineModal } from "./engine3d.js";
import { initRouteModal, isRouteModalOpen, closeRouteModal } from "./routeMap.js";
import { initCarRadio } from "./carRadio.js";
import { getMasterVolume, setMasterVolume, togglePlayPause } from "./audioPlayer.js";
import { showToast } from "./toast.js";

initNavigation();
initOdometer();
initShowcase();
initExtras();
initEngineModal();
initRouteModal();
initCarRadio();

const startJourneyBtn = document.getElementById("startJourneyBtn");
startJourneyBtn?.addEventListener("click", () => {
  navigateToView("view-viaje");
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
    if (isEngineModalOpen()) {
      closeEngineModal();
      return;
    }
    if (isRouteModalOpen()) {
      closeRouteModal();
      return;
    }
    if (isCinemaMode()) {
      exitCinemaMode();
      return;
    }
  }

  const activeTag = document.activeElement?.tagName;
  const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(activeTag);
  const anyModalOpen = isLightboxOpen() || isEngineModalOpen() || isRouteModalOpen();

  if (!anyModalOpen && !isTyping) {
    const viajeActive = document.getElementById("view-viaje")?.classList.contains("active");
    if (viajeActive && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      navigateShowcaseSlide(e.key === "ArrowLeft" ? -1 : 1);
      return;
    }
  }

  if (e.code === "Space") {
    if (["INPUT", "TEXTAREA", "BUTTON", "A", "SELECT"].includes(activeTag)) return;
    if (anyModalOpen) return;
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
