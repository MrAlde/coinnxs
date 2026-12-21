(() => {
  "use strict";

  const ACCESS_PIN = "188188";
  const gate = document.getElementById("pinGate");
  if (!gate) return;

  const form = document.getElementById("pinForm");
  const input = document.getElementById("pinFirst");
  const message = document.getElementById("pinMessage");

  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 6);
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const entered = input.value;

    if (!/^\d{6}$/.test(entered)) {
      message.textContent = "PIN harus tepat 6 angka.";
      input.focus();
      return;
    }

    if (entered === ACCESS_PIN) {
      input.value = "";
      gate.hidden = true;
      return;
    }

    input.value = "";
    message.textContent = "PIN salah. Silakan coba lagi.";
    input.focus();
  });

  input.focus();
})();
