import { startShowcaseAutoplay, stopNfAudio } from "./showcase.js";
import { stopWishlistAudio } from "./extras.js";

const routeLabels = {
  "view-inicio": "Cáceres ↔ Valencia",
  "view-viaje": "02 · Viaje",
  "view-extras": "03 · Juegos & Más",
  "view-regalo": "04 · Regalo"
};

export function initNavigation() {
  const dockButtons = document.querySelectorAll(".dock-btn");
  const views = document.querySelectorAll(".view");
  const routePill = document.getElementById("routePill");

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

      if (routePill && routeLabels[targetId]) {
        routePill.textContent = routeLabels[targetId];
      }

      if (targetId === "view-viaje") {
        stopWishlistAudio();
        startShowcaseAutoplay();
      } else {
        stopNfAudio();
        if (targetId !== "view-extras") {
          stopWishlistAudio();
        }
      }
    });
  });
}