/* Author: M3 | Purpose: add an accessible scroll-to-top control on long pages | Dependencies: css/scrolltop.css */
"use strict";

// Extra feature: reveal one small return-to-top control after a long scroll.
function initScrollToTop() {
  const mainContent = document.querySelector("main");
  if (!mainContent) return;

  const button = document.createElement("button");
  button.className = "scrolltop-button";
  button.type = "button";
  button.setAttribute("aria-label", "Scroll to top");
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↑";
  button.append(arrow);
  document.body.append(button);

  const updateVisibility = () => {
    button.classList.toggle("is-visible", window.scrollY > 400);
  };

  button.addEventListener("click", () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();
}

initScrollToTop();
