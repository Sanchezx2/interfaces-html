import { startShowcaseAutoplay } from "./showcase.js";
import { stopAllAudio } from "./audioPlayer.js";

export function navigateToView(targetId) {
  const dockButtons = document.querySelectorAll(".dock-btn");
  const views = document.querySelectorAll(".view");

  dockButtons.forEach((b) => {
    b.classList.toggle("active", b.dataset.target === targetId);
  });

  views.forEach((v) => v.classList.remove("active"));
  const targetView = document.getElementById(targetId);
  if (targetView) {
    targetView.classList.add("active");
    targetView.scrollTop = 0;
  }

  stopAllAudio();

  if (targetId === "view-viaje") {
    startShowcaseAutoplay();
  }
}

export function initNavigation() {
  const dockButtons = document.querySelectorAll(".dock-btn");
  dockButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateToView(btn.dataset.target);
    });
  });
}
