/*
  Preferencia de movimiento: animaciones encendidas ("on") o pausadas ("off").

  Igual que theme.js, se carga en <head> SIN defer para decidir antes de
  dibujar la página. Reglas:
  - Si la persona tocó el botón de pausa, se respeta lo que eligió.
  - Si no, se pausan cuando el dispositivo pide "reducir movimiento".

  El resultado queda en <html data-motion="on|off"> y se avisa con el
  evento "motionchange", que escuchan los efectos de js/fx/.
*/
(function () {
  const STORAGE_KEY = "vixel-motion";
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function readStored() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "on" || value === "off" ? value : null;
    } catch {
      return null;
    }
  }

  function store(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Si no se puede guardar, vale solo para esta visita.
    }
  }

  function systemDefault() {
    return reduceMotion.matches ? "off" : "on";
  }

  function apply(value) {
    root.dataset.motion = value;
    const button = document.querySelector("[data-motion-toggle]");
    if (button) button.setAttribute("aria-pressed", String(value === "off"));
    document.dispatchEvent(new CustomEvent("motionchange", { detail: { motion: value } }));
  }

  apply(readStored() ?? systemDefault());

  reduceMotion.addEventListener("change", () => {
    if (!readStored()) apply(systemDefault());
  });

  document.addEventListener("DOMContentLoaded", () => {
    apply(root.dataset.motion); // sincroniza el estado del botón
    const button = document.querySelector("[data-motion-toggle]");
    if (!button) return;
    button.addEventListener("click", () => {
      const next = root.dataset.motion === "on" ? "off" : "on";
      store(next);
      apply(next);
    });
  });
})();
