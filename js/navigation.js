import { startShowcaseAutoplay, exitCinemaMode } from "./showcase.js";
import { isAudioPlaying } from "./audioPlayer.js";
import { syncCarRadioVisibility } from "./carRadio.js";

export function navigateToView(targetId) {
  const dockButtons = document.querySelectorAll(".dock-btn");
  const views = document.querySelectorAll(".view");

  exitCinemaMode();

  dockButtons.forEach((b) => {
    b.classList.toggle("active", b.dataset.target === targetId);
  });

  views.forEach((v) => v.classList.remove("active"));
  const targetView = document.getElementById(targetId);
  if (targetView) {
    targetView.classList.add("active");
    targetView.scrollTop = 0;
  }

  if (targetId === "view-viaje" && !isAudioPlaying()) {
    startShowcaseAutoplay();
  }

  syncCarRadioVisibility(targetId);
}

export function initNavigation() {
  const dockButtons = document.querySelectorAll(".dock-btn");
  dockButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateToView(btn.dataset.target);
    });
  });
}
