/*
  Punto de entrada de los efectos visuales.

  Busca en el HTML los atributos data-* de cada efecto y los activa.
  Los efectos son una mejora: si este archivo falla o no carga, la página
  se ve y funciona igual, solo que quieta.

  Con <html data-motion="off"> (botón de pausa o "reducir movimiento"):
  se frena el ticker y cada efecto deja un cuadro quieto.
*/
import { ticker, motionOn, root } from "./core.js";
import { createPixelField } from "./pixel-field.js";
import { createPixelGlow } from "./pixel-glow.js";
import { createScene } from "./scene.js";
import { setupGlitch } from "./glitch.js";
import { setupReveal } from "./reveal.js";

const all = (selector) => [...document.querySelectorAll(selector)];

function init() {
  const effects = [
    ...all("[data-pixel-field]").map(createPixelField),
    ...all("[data-pixel-glow]").map(createPixelGlow),
    ...all("[data-tilt]").map(createScene),
  ];

  for (const effect of effects) ticker.add(effect.update);
  setupGlitch(all("[data-glitch]"));
  setupReveal(all("[data-reveal]"));

  // La animación de entrada de la portada se quita al terminar,
  // así no interfiere con el glitch ni recorta el foco de los botones.
  for (const element of all(".intro")) {
    element.addEventListener("animationend", () => element.classList.remove("intro"), { once: true });
  }

  function applyMotion() {
    if (motionOn() && !document.hidden) {
      ticker.start();
    } else {
      ticker.stop();
      if (!motionOn()) {
        all(".intro").forEach((element) => element.classList.remove("intro"));
        effects.forEach((effect) => effect.still());
      }
    }
  }

  document.addEventListener("motionchange", applyMotion);
  document.addEventListener("visibilitychange", applyMotion);
  applyMotion();

  root.classList.add("fx-ready");
}

init();
