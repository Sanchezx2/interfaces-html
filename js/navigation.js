import { startShowcaseAutoplay } from "./showcase.js";
import { stopAllAudio } from "./audioPlayer.js";

export function initNavigation() {
  const dockButtons = document.querySelectorAll(".dock-btn");
  const views = document.querySelectorAll(".view");

  dockButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;

      dockButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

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
    });
  });
}
