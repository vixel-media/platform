/*
  Escena 2.5D: planos 2D ubicados a distintas profundidades dentro de un
  espacio 3D (la profundidad de cada plano está en effects.css).
  Este módulo solo inclina el conjunto según el mouse; en pantallas
  táctiles, o si el mouse no está encima, se balancea solo.

  Uso en HTML: <div data-tilt> ... planos ... </div>
  Escribe las variables CSS --tilt-x y --tilt-y (en grados).
*/
import { watchInView } from "./core.js";

const MAX_X = 7; // grados de inclinación vertical
const MAX_Y = 10; // grados de inclinación horizontal

export function createScene(stage) {
  const area = stage.closest("section") || stage;
  const state = { inView: false };
  watchInView(stage, state);

  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let pointerInside = false;

  area.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const rect = stage.getBoundingClientRect();
    targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    pointerInside = true;
  });

  area.addEventListener("pointerleave", () => {
    pointerInside = false;
  });

  function update(dt, time) {
    if (!state.inView) return;
    if (!pointerInside) {
      targetX = Math.sin(time * 0.45) * 0.45;
      targetY = Math.cos(time * 0.35) * 0.3;
    }
    const ease = Math.min(1, dt * 4);
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    stage.style.setProperty("--tilt-x", `${(-y * MAX_X).toFixed(2)}deg`);
    stage.style.setProperty("--tilt-y", `${(x * MAX_Y).toFixed(2)}deg`);
  }

  function still() {
    stage.style.removeProperty("--tilt-x");
    stage.style.removeProperty("--tilt-y");
  }

  return { update, still };
}
