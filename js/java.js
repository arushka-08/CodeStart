/* Author: M4 | Purpose: validate the Java starter form and count message characters | Dependencies: none */
"use strict";

// Extra feature: count message characters and signal the two limit thresholds.
function initCharacterCounter() {
  const messageField = document.querySelector("#message");
  if (!messageField) return;

  const counter = document.querySelector("#message-counter");
  const meter = counter?.closest(".character-meter");
  if (!counter || !meter) return;

  const updateCount = () => {
    const length = messageField.value.length;
    counter.textContent = `${length} / 300`;
    meter.classList.toggle("near-limit", length > 240 && length < 270);
    meter.classList.toggle("at-limit", length >= 270);
  };

  messageField.addEventListener("input", updateCount);
  messageField.addEventListener("change", updateCount);
  updateCount();
}

// R4: validate each starter-plan field, focus the first error, then reset on success.
function initJavaStarterForm() {
  const form = document.querySelector("#java-form");
  if (!form) return;

  const fullName = form.querySelector("#full-name");
  const email = form.querySelector("#email");
  const phone = form.querySelector("#phone");
  const age = form.querySelector("#age");
  const experienceGroup = form.querySelector("#experience-group");
  const goal = form.querySelector("#goal");
  const terms = form.querySelector("#terms");
  const successMessage = form.querySelector("#form-success");
  if (!fullName || !email || !phone || !age || !experienceGroup || !goal || !terms || !successMessage) return;

  const errorFor = (fieldId) => form.querySelector(`#${fieldId}-error`);
  const setFieldError = (field, message) => {
    const error = errorFor(field.id === "full-name" ? "name" : field.id);
    if (!error) return;
    field.classList.toggle("invalid", message.length > 0);
    field.setAttribute("aria-invalid", String(message.length > 0));
    error.textContent = message;
  };

  const validateForm = () => {
    setFieldError(fullName, fullName.value.trim() ? "" : "Please enter your full name.");

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    setFieldError(email, emailIsValid ? "" : "Enter an email like name@mail.kz.");

    const phoneIsValid = phone.value.trim() === "" || /^\+7 7\d{2} \d{3} \d{2} \d{2}$/.test(phone.value.trim());
    setFieldError(phone, phoneIsValid ? "" : "Use +7 7XX XXX XX XX or leave this field empty.");

    const ageNumber = Number(age.value);
    const ageIsValid = age.value.trim() !== "" && Number.isInteger(ageNumber) && ageNumber >= 16 && ageNumber <= 120;
    setFieldError(age, ageIsValid ? "" : "Enter an age from 16 to 120.");

    const experienceError = errorFor("experience");
    const selectedExperience = form.querySelector('input[name="experience"]:checked');
    const experienceIsValid = selectedExperience !== null;
    experienceGroup.classList.toggle("invalid", !experienceIsValid);
    if (experienceError) experienceError.textContent = experienceIsValid ? "" : "Choose the option that fits you best.";

    setFieldError(goal, goal.value ? "" : "Choose a project direction.");

    const termsLabel = form.querySelector(".terms-option");
    terms.classList.toggle("invalid", !terms.checked);
    terms.setAttribute("aria-invalid", String(!terms.checked));
    if (termsLabel) termsLabel.classList.toggle("invalid", !terms.checked);
    const termsError = errorFor("terms");
    if (termsError) termsError.textContent = terms.checked ? "" : "Please agree before preparing your plan.";

    const firstInvalid = form.querySelector(".invalid");
    if (!firstInvalid) return null;
    if (firstInvalid instanceof HTMLFieldSetElement) return firstInvalid.querySelector('input[type="radio"]');
    if (firstInvalid instanceof HTMLLabelElement) return firstInvalid.querySelector("input");
    return firstInvalid;
  };

  const clearFeedback = () => {
    form.querySelectorAll(".invalid").forEach((element) => element.classList.remove("invalid"));
    form.querySelectorAll('[aria-invalid="true"]').forEach((element) => element.setAttribute("aria-invalid", "false"));
    form.querySelectorAll(".field-error").forEach((element) => { element.textContent = ""; });
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.classList.remove("is-visible");
    successMessage.textContent = "";

    const firstInvalid = validateForm();
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    form.reset();
    clearFeedback();
    const counter = form.querySelector("#message-counter");
    const meter = counter?.closest(".character-meter");
    if (counter) counter.textContent = "0 / 300";
    if (meter) meter.classList.remove("near-limit", "at-limit");
    successMessage.textContent = "Your Java starter plan is ready. Your information stayed in this browser.";
    successMessage.classList.add("is-visible");
    successMessage.focus();
  });

  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      const counter = form.querySelector("#message-counter");
      const meter = counter?.closest(".character-meter");
      if (counter) counter.textContent = "0 / 300";
      if (meter) meter.classList.remove("near-limit", "at-limit");
    }, 0);
  });
}

// Supporting content: cycle through short Java object examples without HTML injection.
function initJavaCodeLab() {
  const nextButton = document.querySelector("#next-example");
  if (!nextButton) return;

  const codeBlock = document.querySelector("#java-example-code");
  const output = document.querySelector("#java-example-output");
  const fileName = document.querySelector("#example-filename");
  if (!codeBlock || !output || !fileName) return;

  const examples = [
    { file: "Lamp.java", label: "Lamp", property: "isOn", code: "class Lamp {\n  private boolean isOn = false;\n\n  void toggle() {\n    isOn = !isOn;\n  }\n}", state: "false" },
    { file: "Plant.java", label: "Plant", property: "wateredToday", code: "class Plant {\n  private boolean wateredToday = false;\n\n  void water() {\n    wateredToday = true;\n  }\n}", state: "true after water()" },
    { file: "Book.java", label: "Book", property: "title", code: "class Book {\n  private String title;\n\n  Book(String title) {\n    this.title = title;\n  }\n}", state: '"A new idea"' }
  ];
  let activeExample = 0;

  nextButton.addEventListener("click", () => {
    activeExample = (activeExample + 1) % examples.length;
    const example = examples[activeExample];
    fileName.textContent = example.file;
    codeBlock.textContent = example.code;
    output.textContent = `${example.label} → ${example.property}: ${example.state}`;
  });
}

initCharacterCounter();
initJavaStarterForm();
initJavaCodeLab();
