/* Author: M1 + M2 | Purpose: shared mobile navigation and saved color theme | Dependencies: none */
"use strict";

// R1: keep the mobile menu state and its accessible button state synchronized.
function initBurgerMenu() {
  const burger = document.querySelector("#burger");
  const navigation = document.querySelector("#primary-nav");
  if (!burger || !navigation) return;

  const closeMenu = () => {
    navigation.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open navigation");
  };

  burger.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

// R2: apply the saved color theme across all pages and persist each new choice.
function initThemeToggle() {
  const toggle = document.querySelector("#theme-toggle");
  const pageBody = document.body;
  const pageRoot = document.documentElement;
  if (!toggle || !pageBody || !pageRoot) return;

  const applyTheme = (theme, shouldSave = true) => {
    const isDark = theme === "dark";
    pageRoot.dataset.theme = isDark ? "dark" : "light";
    pageBody.classList.toggle("dark", isDark);
    toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    toggle.title = isDark ? "Switch to light theme" : "Switch to dark theme";
    const icon = toggle.querySelector(".theme-icon");
    if (icon) icon.textContent = isDark ? "☼" : "☾";

    if (shouldSave) {
      try {
        localStorage.setItem("codestart_theme", isDark ? "dark" : "light");
      } catch (error) {
        pageRoot.dataset.theme = isDark ? "dark" : "light";
      }
    }
  };

  const savedTheme = pageRoot.dataset.theme === "light" ? "light" : "dark";
  applyTheme(savedTheme, false);
  toggle.addEventListener("click", () => {
    const nextTheme = pageRoot.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

initBurgerMenu();
initThemeToggle();
