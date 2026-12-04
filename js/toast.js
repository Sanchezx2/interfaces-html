let toastTimer = null;

export function showToast(message) {
  const toastEl = document.getElementById("appToast");
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.hidden = false;
  toastEl.classList.add("is-visible");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-visible");
    setTimeout(() => {
      toastEl.hidden = true;
    }, 250);
  }, 3600);
}

