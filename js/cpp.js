/* Author: M5 | Purpose: control the C++ use-case slider and compiler-error accordion | Dependencies: local SVG illustrations */
"use strict";

// Extra feature: make the four C++ use cases navigable by button and arrow key.
function initCppSlider() {
  const slider = document.querySelector("#cpp-slider");
  if (!slider) return;

  const image = slider.querySelector(".slide-image");
  const title = slider.querySelector(".slide-title");
  const description = slider.querySelector(".slide-description");
  const category = slider.querySelector(".slide-category");
  const marker = slider.querySelector(".slide-marker");
  const numeral = slider.querySelector(".slider-numeral");
  const announcement = slider.querySelector(".slider-announcement");
  const dots = Array.from(slider.querySelectorAll("[data-slide-dot]"));
  const previousButton = slider.querySelector("[data-slide-prev]");
  const nextButton = slider.querySelector("[data-slide-next]");
  if (!image || !title || !description || !category || !marker || !numeral || !announcement || dots.length === 0 || !previousButton || !nextButton) return;

  const slides = [
    { title: "Games that feel alive.", category: "REAL-TIME WORLDS", description: "Game engines use C++ where responsive input, fast rendering, and large interactive worlds all need to work together.", image: "images/cpp/games.svg", alt: "An illustrated game controller floating above a neon landscape", tags: ["UNREAL ENGINE", "REAL-TIME"] },
    { title: "Browsers built for speed.", category: "THE OPEN WEB", description: "Browser engines use C++ to turn pages, scripts, and media into fast experiences millions of people can use.", image: "images/cpp/browsers.svg", alt: "An illustrated browser window with colorful interface panels", tags: ["CHROMIUM", "WEB ENGINES"] },
    { title: "The systems beneath us.", category: "OPERATING SYSTEMS", description: "Core system tools use C++ when they need to manage hardware, memory, and processes efficiently.", image: "images/cpp/os.svg", alt: "An illustrated computer processor connected to system layers", tags: ["SYSTEMS", "HARDWARE"] },
    { title: "Robots that respond.", category: "ROBOTICS & CONTROL", description: "Robotics combines fast control loops with hardware access, turning code into movement in the physical world.", image: "images/cpp/robots.svg", alt: "An illustrated friendly robot with sensor paths and wheels", tags: ["ROBOTICS", "CONTROL"] }
  ];
  let activeSlide = 0;

  const updateSlider = (requestedIndex) => {
    activeSlide = (requestedIndex + slides.length) % slides.length;
    const slide = slides[activeSlide];
    image.classList.add("is-changing");
    image.src = slide.image;
    image.alt = slide.alt;
    title.textContent = slide.title;
    description.textContent = slide.description;
    category.textContent = slide.category;
    numeral.textContent = String(activeSlide + 1).padStart(2, "0");
    marker.textContent = `${String(activeSlide + 1).padStart(2, "0")} — ${String(slides.length).padStart(2, "0")}`;
    announcement.textContent = `Slide ${activeSlide + 1} of ${slides.length}: ${slide.title} ${slide.description}`;
    dots.forEach((dot, index) => {
      const isActive = index === activeSlide;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", String(isActive));
    });
    const tags = slider.querySelector(".slide-tags");
    if (tags) {
      tags.replaceChildren(...slide.tags.map((label) => {
        const tag = document.createElement("span");
        tag.textContent = label;
        return tag;
      }));
    }
    window.setTimeout(() => image.classList.remove("is-changing"), 140);
  };

  previousButton.addEventListener("click", () => updateSlider(activeSlide - 1));
  nextButton.addEventListener("click", () => updateSlider(activeSlide + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => updateSlider(Number(dot.dataset.slideDot)));
  });
  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      updateSlider(activeSlide - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      updateSlider(activeSlide + 1);
    }
  });
}

// Supporting content: expand one compiler-error explanation at a time.
function initCppErrorAccordion() {
  const accordion = document.querySelector("#error-ticker");
  if (!accordion) return;

  const triggers = Array.from(accordion.querySelectorAll("[aria-controls]"));
  if (triggers.length === 0) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const shouldOpen = trigger.getAttribute("aria-expanded") !== "true";

      triggers.forEach((otherTrigger) => {
        const otherPanelId = otherTrigger.getAttribute("aria-controls");
        const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
        otherTrigger.setAttribute("aria-expanded", "false");
        const icon = otherTrigger.querySelector(".error-toggle");
        if (icon) icon.textContent = "+";
        if (otherPanel) otherPanel.hidden = true;
      });

      trigger.setAttribute("aria-expanded", String(shouldOpen));
      panel.hidden = !shouldOpen;
      const icon = trigger.querySelector(".error-toggle");
      if (icon) icon.textContent = shouldOpen ? "−" : "+";
    });
  });
}

initCppSlider();
initCppErrorAccordion();
