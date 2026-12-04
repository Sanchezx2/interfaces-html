export function navigateToSala(salaId) {
  const navButtons = document.querySelectorAll(".sala-link");
  const salas = document.querySelectorAll(".sala");

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === salaId);
  });

  salas.forEach((sala) => {
    const isTarget = sala.id === salaId;
    sala.classList.toggle("active", isTarget);
    if (isTarget) {
      sala.scrollTop = 0;
    }
  });
}

export function initNavigation() {
  const navButtons = document.querySelectorAll(".sala-link");
  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateToSala(btn.dataset.target);
    });
  });
}
