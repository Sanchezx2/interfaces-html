const START_DATE = new Date(2021, 6, 27, 0, 0, 0);

function renderDigits(container, value) {
  const padded = String(value).padStart(4, "0");
  const chars = padded.split("");
  container.innerHTML = chars
    .map((digit, idx) => {
      const tripClass = idx === chars.length - 1 ? "is-trip" : "";
      return `<span class="odo-digit ${tripClass}">${digit}</span>`;
    })
    .join("");
}

function computeBreakdown(now) {
  let years = now.getFullYear() - START_DATE.getFullYear();
  let months = now.getMonth() - START_DATE.getMonth();
  let days = now.getDate() - START_DATE.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonthEnd.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");

  return `${years}A · ${months}M · ${days}D · ${hh}:${mm}:${ss}`;
}

function computeNextAnniversary(now) {
  if (now.getMonth() === 6 && now.getDate() === 27) {
    return "HOY · ANIVERSARIO 27.07";
  }

  let nextYear = now.getFullYear();
  const thisYearAnniv = new Date(nextYear, 6, 27, 0, 0, 0);
  if (now > thisYearAnniv) {
    nextYear += 1;
  }

  const target = new Date(nextYear, 6, 27, 0, 0, 0);
  const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  return `FALTAN ${diffDays} DÍAS · 27 JUL`;
}

export function initOdometer() {
  const digitsContainer = document.getElementById("odometerDigits");
  const liveClockEl = document.getElementById("odometerLiveClock");
  const nextAnnivEl = document.getElementById("nextAnniversaryNote");
  if (!digitsContainer) return;

  const getTotalDays = () => {
    const now = new Date();
    const diffMs = Math.max(0, now - START_DATE);
    return Math.floor(diffMs / (1000 * 60 * 60 * 24));
  };

  const targetDays = getTotalDays();
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || targetDays === 0) {
    renderDigits(digitsContainer, targetDays);
  } else {
    const duration = 950;
    const startTime = performance.now();
    let lastShown = -1;

    const tickRoll = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(targetDays * eased);
      if (val !== lastShown) {
        renderDigits(digitsContainer, val);
        lastShown = val;
      }
      if (t < 1) {
        requestAnimationFrame(tickRoll);
      }
    };
    requestAnimationFrame(tickRoll);
  }

  const updateLiveMeta = () => {
    const now = new Date();
    if (liveClockEl) liveClockEl.textContent = computeBreakdown(now);
    if (nextAnnivEl) nextAnnivEl.textContent = computeNextAnniversary(now);
  };

  updateLiveMeta();
  setInterval(updateLiveMeta, 1000);
}
