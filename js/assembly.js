/* Author: M3 | Purpose: validate and convert unsigned 32-bit values for EAX | Dependencies: none */
"use strict";

// Extra feature: validate an unsigned value and render its 32-bit EAX forms.
function initAssemblyConverter() {
  const form = document.querySelector("#converter-form");
  if (!form) return;

  const input = document.querySelector("#number-input");
  const baseSelect = document.querySelector("#number-base");
  const errorMessage = document.querySelector("#converter-error");
  const binaryOutput = document.querySelector("#binary-output");
  const hexOutput = document.querySelector("#hex-output");
  const decimalOutput = document.querySelector("#decimal-output");
  const instructionOutput = document.querySelector("#instruction-output");
  const copyButton = document.querySelector("#copy-instruction");
  if (!input || !baseSelect || !errorMessage || !binaryOutput || !hexOutput || !decimalOutput || !instructionOutput) return;

  const parseInput = (rawValue, base) => {
    const value = rawValue.trim();
    if (value.length === 0) return { error: "Enter a whole number to convert." };

    const patterns = {
      "10": /^\d+$/,
      "2": /^[01]+$/,
      "16": /^(?:0[xX])?[0-9a-fA-F]+$/
    };
    if (!patterns[base].test(value)) {
      const baseName = base === "2" ? "binary (0 and 1 only)" : base === "16" ? "hexadecimal (0–9 and A–F)" : "decimal (digits 0–9)";
      return { error: `Use ${baseName} digits for the selected base.` };
    }

    const normalizedValue = base === "16" ? value.replace(/^0[xX]/, "") : value;
    const number = Number.parseInt(normalizedValue, Number(base));
    if (!Number.isSafeInteger(number) || number < 0 || number > 4294967295) {
      return { error: "Enter a value from 0 to 4,294,967,295." };
    }
    return { number };
  };

  const showError = (message) => {
    errorMessage.textContent = message;
    input.classList.toggle("invalid", message.length > 0);
    input.setAttribute("aria-invalid", String(message.length > 0));
  };

  const renderNumber = (number) => {
    const fullBinary = number.toString(2).padStart(32, "0");
    const groupedBinary = fullBinary.match(/.{4}/g)?.join(" ") ?? fullBinary;
    const hexValue = `0x${number.toString(16).toUpperCase().padStart(8, "0")}`;
    binaryOutput.textContent = groupedBinary;
    hexOutput.textContent = hexValue;
    decimalOutput.textContent = number.toString(10);
    instructionOutput.textContent = `mov eax, ${hexValue}`;
    showError("");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = parseInput(input.value, baseSelect.value);
    if (result.error) {
      showError(result.error);
      input.focus();
      return;
    }
    renderNumber(result.number);
  });

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(instructionOutput.textContent);
        copyButton.textContent = "✓";
        copyButton.setAttribute("aria-label", "Assembler instruction copied");
      } catch (error) {
        copyButton.setAttribute("aria-label", "Clipboard is unavailable; read the instruction beside this button");
      }
    });
  }

  form.requestSubmit();
}

initAssemblyConverter();
