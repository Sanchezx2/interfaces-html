import { initNavigation } from "./navigation.js";
import { initOdometer } from "./odometer.js";
import { initShowcase, setGlobalVolume } from "./showcase.js";
import { initExtras, setWishlistVolume } from "./extras.js";

initNavigation();
initOdometer();
initShowcase();
initExtras();

const volumeSlider = document.getElementById("globalVolume");
const volumePct = document.getElementById("globalVolumePct");

if (volumeSlider) {
  const applyVolume = (val) => {
    const num = Math.min(1, Math.max(0, parseFloat(val)));
    setGlobalVolume(num);
    setWishlistVolume(num);
    if (volumePct) {
      volumePct.textContent = `${Math.round(num * 100)}%`;
    }
  };

  applyVolume(volumeSlider.value);

  volumeSlider.addEventListener("input", (e) => {
    applyVolume(e.target.value);
  });
}