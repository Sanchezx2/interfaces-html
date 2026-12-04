import { exitCinemaMode } from "./showcase.js";

const CHAPTER_IDS = ["cap-inicio", "cap-viaje", "cap-archivo", "cap-taller", "cap-regalo"];

export function navigateToChapter(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  exitCinemaMode();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setActiveNavLink(activeId) {
  document.querySelectorAll(".chapter-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.target === activeId);
  });
}

export function initNavigation() {
  const navLinks = document.querySelectorAll(".chapter-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.dataset.target;
      setActiveNavLink(targetId);
      navigateToChapter(targetId);
    });
  });

  if (typeof IntersectionObserver !== "undefined") {
    const sections = CHAPTER_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveNavLink(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.05, 0.25, 0.5]
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}
