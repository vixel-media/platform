/*
  Glitch: un "error digital" breve (menos de medio segundo).
  El dibujo del glitch está en effects.css; acá solo se decide cuándo.

  Uso en HTML:
    data-glitch          → al pasar el mouse por encima
    data-glitch="auto"   → además, cada tanto (entre 5 y 11 segundos)

  Exporta glitch(element) para dispararlo desde otros efectos.
*/
import { motionOn, random, watchInView } from "./core.js";

const DURATION = 450; // ms; igual que la animación en effects.css

export function glitch(element) {
  if (!motionOn() || element.classList.contains("intro")) return;
  element.classList.remove("is-glitching");
  void element.offsetWidth; // reinicia la animación si ya estaba
  element.classList.add("is-glitching");
  clearTimeout(element.glitchTimer);
  element.glitchTimer = setTimeout(() => element.classList.remove("is-glitching"), DURATION);
}

export function setupGlitch(elements) {
  for (const element of elements) {
    element.addEventListener("pointerenter", () => glitch(element));

    if (element.dataset.glitch === "auto") {
      const state = { inView: false };
      watchInView(element, state);
      const schedule = () => {
        setTimeout(() => {
          if (state.inView && !document.hidden) glitch(element);
          schedule();
        }, random(5000, 11000));
      };
      schedule();
    }
  }
}
