import { rouletteCategoriesData, paddockPassesData } from "./data/workshop.js";
import { showToast } from "./toast.js";

const PADDOCK_STORAGE_KEY = "lucia_paddock_passes_v1";

// --- SELECTOR MECÁNICO DE PLANES ---
function initPlanRoulette() {
  const catsHost = document.getElementById("rouletteCats");
  const spinBtn = document.getElementById("spinRouletteBtn");
  const displayEl = document.getElementById("rouletteDisplay");
  const gearBadgeEl = document.getElementById("rouletteGearBadge");
  const titleEl = document.getElementById("rouletteResultTitle");
  const noteEl = document.getElementById("rouletteResultNote");

  if (!catsHost || !spinBtn || !titleEl || !noteEl) return;

  const keys = Object.keys(rouletteCategoriesData);
  let activeKey = keys[0];
  let spinning = false;
  let lastPickedIdx = -1;

  const renderCats = () => {
    catsHost.innerHTML = keys
      .map(
        (key) => `
        <button
          type="button"
          class="gear-btn ${key === activeKey ? "active" : ""}"
          data-roulette-cat="${key}"
        >${rouletteCategoriesData[key].label}</button>`
      )
      .join("");

    if (gearBadgeEl) {
      gearBadgeEl.textContent = `MARCHA ${rouletteCategoriesData[activeKey].gear}`;
    }

    catsHost.querySelectorAll(".gear-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (spinning) return;
        activeKey = btn.dataset.rouletteCat;
        lastPickedIdx = -1;
        renderCats();
        titleEl.textContent = `Modo: ${rouletteCategoriesData[activeKey].label}`;
        noteEl.textContent = "Pulsa la palanca para elegir propuesta al azar.";
      });
    });
  };

  spinBtn.addEventListener("click", () => {
    if (spinning) return;
    const pool = rouletteCategoriesData[activeKey]?.items || [];
    if (!pool.length) return;

    spinning = true;
    spinBtn.disabled = true;
    displayEl?.classList.add("is-spinning");

    let targetIdx = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && targetIdx === lastPickedIdx) {
      targetIdx = (targetIdx + 1) % pool.length;
    }
    lastPickedIdx = targetIdx;

    let step = 0;
    const totalSteps = 12;

    const runStep = () => {
      const sample = step < totalSteps ? pool[step % pool.length] : pool[targetIdx];
      titleEl.textContent = sample.title;
      noteEl.textContent = step < totalSteps ? "GIRANDO SELECTOR..." : sample.note;

      if (step < totalSteps) {
        step += 1;
        setTimeout(runStep, 45 + step * 10);
      } else {
        spinning = false;
        spinBtn.disabled = false;
        displayEl?.classList.remove("is-spinning");
      }
    };

    runStep();
  });

  renderCats();
}

// --- PASES DE PADDOCK (PERSISTENTES DE 1 SOLO USO + RESET OCULTO) ---
function loadPassesState() {
  try {
    const raw = localStorage.getItem(PADDOCK_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function savePassesState(map) {
  try {
    localStorage.setItem(PADDOCK_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

function initPaddockPasses() {
  const grid = document.getElementById("couponsGrid");
  const secretResetBtn = document.getElementById("secretResetPassesBtn");
  if (!grid) return;

  let redeemedMap = loadPassesState();

  const renderPasses = (justStampedId = null) => {
    grid.innerHTML = paddockPassesData
      .map((pass) => {
        const redeemedDate = redeemedMap[pass.id];
        const isRedeemed = Boolean(redeemedDate);
        const stampClass = justStampedId === pass.id ? "just-stamped" : "";

        return `
          <article class="paddock-pass ${isRedeemed ? "is-redeemed" : ""} ${stampClass}">
            <div class="pass-head">
              <span class="pass-serial">${pass.id}</span>
              ${
                isRedeemed
                  ? `<span class="pass-stamp">CANJEADO · ${redeemedDate}</span>`
                  : `<span class="pass-status">1 USO · SIN CADUCIDAD</span>`
              }
            </div>
            <h3>${pass.title}</h3>
            <p class="pass-desc">${pass.desc}</p>
            <div class="pass-stub">
              <button
                type="button"
                class="pass-redeem-btn"
                data-pass-id="${pass.id}"
                ${isRedeemed ? "disabled" : ""}
              >
                ${isRedeemed ? `SELLADO EL ${redeemedDate}` : "CANJEAR PASE"}
              </button>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".pass-redeem-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.passId;
        if (redeemedMap[id]) return;

        const now = new Date();
        const dd = String(now.getDate()).padStart(2, "0");
        const mm = String(now.getMonth() + 1).padStart(2, "0");
        const yyyy = now.getFullYear();

        redeemedMap[id] = `${dd}.${mm}.${yyyy}`;
        savePassesState(redeemedMap);
        renderPasses(id);
        showToast(`Pase ${id} canjeado el ${redeemedMap[id]} ♥`);
      });
    });
  };

  if (secretResetBtn) {
    let armedTimer = null;
    let armed = false;
    const defaultLabel = secretResetBtn.textContent;

    secretResetBtn.addEventListener("click", () => {
      if (!armed) {
        armed = true;
        secretResetBtn.textContent = "[PULSA OTRA VEZ PARA RESETEAR VALES]";
        clearTimeout(armedTimer);
        armedTimer = setTimeout(() => {
          armed = false;
          secretResetBtn.textContent = defaultLabel;
        }, 4000);
        return;
      }

      clearTimeout(armedTimer);
      armed = false;
      secretResetBtn.textContent = defaultLabel;
      redeemedMap = {};
      savePassesState(redeemedMap);
      renderPasses();
      showToast("Vales de paddock reiniciados.");
    });
  }

  renderPasses();
}

export function initWorkshop() {
  initPlanRoulette();
  initPaddockPasses();
}
