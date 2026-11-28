export function initOdometer() {
  const digitsContainer = document.getElementById("odometerDigits");
  if (!digitsContainer) return;

  const startDate = new Date(2021, 6, 27);
  const now = new Date();
  const diffMs = Math.max(0, now - startDate);
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const paddedDays = String(days).padStart(4, "0");

  digitsContainer.innerHTML = paddedDays
    .split("")
    .map((digit) => `<span class="odo-digit">${digit}</span>`)
    .join("");
}