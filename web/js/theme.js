/*
  Tema claro/oscuro.

  Se carga en <head> SIN defer para aplicar el tema antes de dibujar la
  página (así no hay un "parpadeo" de colores al entrar).

  Reglas:
  - Si la persona eligió un tema con el botón, se respeta (queda guardado).
  - Si no eligió, sigue al dispositivo, incluso si este cambia en vivo.
*/
(function () {
  const STORAGE_KEY = "vixel-theme";
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function readStoredTheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null; // modo privado o almacenamiento bloqueado
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Si no se puede guardar, el cambio vale solo para esta visita.
    }
  }

  function systemTheme() {
    return media.matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const button = document.querySelector("[data-theme-toggle]");
    if (button) {
      const nextName = theme === "dark" ? "claro" : "oscuro";
      button.setAttribute("aria-label", `Cambiar a modo ${nextName}`);
    }
  }

  applyTheme(readStoredTheme() ?? systemTheme());

  media.addEventListener("change", () => {
    if (!readStoredTheme()) applyTheme(systemTheme());
  });

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(root.dataset.theme); // actualiza la etiqueta del botón
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      storeTheme(next);
      applyTheme(next);
    });
  });
})();
