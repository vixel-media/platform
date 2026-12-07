/*
  Aparición al hacer scroll: los elementos con data-reveal entran desde
  "atrás" (profundidad) cuando llegan a la pantalla. Los de un mismo
  grupo entran uno tras otro. Si el elemento tiene data-glitch, al
  aparecer hace un glitch.

  Los que ya se ven al cargar la página no se animan (evita parpadeos).
  El estilo de "escondido" está en effects.css y solo aplica si
  html tiene la clase fx-ready (o sea, si este JavaScript corrió).
*/
import { glitch } from "./glitch.js";

const STAGGER = 110; // ms entre elementos del mismo grupo

export function setupReveal(elements) {
  const pending = [];

  for (const element of elements) {
    if (element.getBoundingClientRect().top < window.innerHeight * 0.92) {
      element.classList.add("is-revealed");
    } else {
      pending.push(element);
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
      entering.forEach((element, index) => {
        observer.unobserve(element);
        setTimeout(() => {
          element.classList.add("is-revealed");
          if (element.matches("[data-glitch]")) setTimeout(() => glitch(element), 350);
        }, index * STAGGER);
      });
    },
    { threshold: 0.15 },
  );

  pending.forEach((element) => observer.observe(element));
}
