/* Author: M5 | Purpose: open, close, and keyboard-manage the Java OOP concept dialog | Dependencies: css/modal.css */
"use strict";

// Extra feature: show OOP details in a keyboard-managed modal dialog.
function initOopModal() {
  const modal = document.querySelector("#oop-modal");
  if (!modal) return;

  const openButtons = Array.from(document.querySelectorAll("[data-concept]"));
  const closeButton = modal.querySelector("[data-modal-close]");
  const title = modal.querySelector("#modal-title");
  const description = modal.querySelector("#modal-description");
  const code = modal.querySelector("#modal-code");
  const index = modal.querySelector("#modal-index");
  if (openButtons.length === 0 || !closeButton || !title || !description || !code || !index) return;

  const conceptDetails = {
    encapsulation: { number: "01", title: "Encapsulation", description: "Keep state private inside an object and offer a small method that controls how it changes.", code: "class Lamp {\n  private boolean isOn;\n\n  void switchOn() {\n    isOn = true;\n  }\n}" },
    inheritance: { number: "02", title: "Inheritance", description: "A specialized class can reuse behavior from a more general class, then add its own details.", code: "class Vehicle {\n  void move() { }\n}\n\nclass Bike extends Vehicle {\n  void ringBell() { }\n}" },
    polymorphism: { number: "03", title: "Polymorphism", description: "Different objects can share one method name and respond according to their own type.", code: "interface Shape {\n  double area();\n}\n\nclass Circle implements Shape {\n  public double area() {\n    return Math.PI * r * r;\n  }\n}" },
    abstraction: { number: "04", title: "Abstraction", description: "Give other code a clear operation to call while the internal steps stay behind that interface.", code: "interface Notifier {\n  void send(String message);\n}\n\n// A caller can use send()\n// without knowing the delivery details." }
  };

  let lastOpener = null;
  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastOpener instanceof HTMLElement && lastOpener.isConnected) lastOpener.focus();
  };

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const concept = conceptDetails[button.dataset.concept];
      if (!concept) return;
      lastOpener = button;
      index.textContent = `CONCEPT ${concept.number}`;
      title.textContent = concept.title;
      description.textContent = concept.description;
      code.textContent = concept.code;
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.matches("[data-modal-backdrop]")) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") {
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

initOopModal();
