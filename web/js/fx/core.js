/*
  Piezas compartidas por todos los efectos visuales.

  - ticker: un único requestAnimationFrame para todos los efectos
    (más eficiente que uno por efecto y fácil de pausar).
  - createCanvas: un lienzo nítido en pantallas de alta densidad.
  - watchInView: avisa si un elemento está en pantalla (fuera de pantalla
    no se dibuja nada, para ahorrar batería).
  - palette / effectiveBackground: colores leídos del CSS, así los
    efectos respetan la marca y el modo claro/oscuro.
*/

export const root = document.documentElement;
export const motionOn = () => root.dataset.motion === "on";

/* ---------- Ticker ---------- */

const subscribers = new Set();
let rafId = 0;
let lastTime = 0;

function frame(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05); // segundos; tope por si la pestaña estuvo frenada
  lastTime = now;
  for (const fn of subscribers) fn(dt, now / 1000);
  rafId = requestAnimationFrame(frame);
}

export const ticker = {
  add(fn) {
    subscribers.add(fn);
  },
  start() {
    if (rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(frame);
  },
  stop() {
    cancelAnimationFrame(rafId);
    rafId = 0;
  },
};

/* ---------- Canvas ---------- */

const MAX_DPR = 2;

export function createCanvas(className) {
  const canvas = document.createElement("canvas");
  canvas.className = className;
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");

  return {
    canvas,
    ctx,
    width: 0,
    height: 0,
    inView: false,
    resize(width, height) {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      this.width = Math.max(1, Math.round(width));
      this.height = Math.max(1, Math.round(height));
      canvas.width = Math.round(this.width * dpr);
      canvas.height = Math.round(this.height * dpr);
      canvas.style.width = `${this.width}px`;
      canvas.style.height = `${this.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    },
    clear() {
      ctx.clearRect(0, 0, this.width, this.height);
    },
  };
}

/* ---------- ¿Está en pantalla? ---------- */

const watched = new Map();
const viewObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const target = watched.get(entry.target);
      if (target) target.inView = entry.isIntersecting;
    }
  },
  { rootMargin: "120px" },
);

export function watchInView(element, target) {
  watched.set(element, target);
  viewObserver.observe(element);
}

/* ---------- Colores ---------- */

let paletteCache = null;

export function palette() {
  if (!paletteCache) {
    const styles = getComputedStyle(root);
    const read = (name) => styles.getPropertyValue(name).trim();
    paletteCache = {
      orange: read("--brand-orange"),
      red: read("--brand-red"),
      yellow: read("--brand-yellow"),
      bg: getComputedStyle(document.body).backgroundColor,
    };
  }
  return paletteCache;
}

// Primer fondo no transparente subiendo desde el elemento.
export function effectiveBackground(element) {
  for (let node = element; node; node = node.parentElement) {
    const color = getComputedStyle(node).backgroundColor;
    if (color && color !== "transparent" && !color.endsWith(", 0)")) return color;
  }
  return palette().bg;
}

// Cuando cambia el tema, se avisa a los efectos para que relean colores.
new MutationObserver(() => {
  paletteCache = null;
  document.dispatchEvent(new Event("themechange"));
}).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

/* ---------- Utilidades ---------- */

export const random = (min, max) => min + Math.random() * (max - min);
export const snap = (value, step) => Math.round(value / step) * step;
// Opacidad "digital": en escalones en lugar de un degradé suave.
export const steppedAlpha = (value, steps = 4) => Math.ceil(Math.max(0, Math.min(1, value)) * steps) / steps;

export function ensurePositioned(element) {
  if (getComputedStyle(element).position === "static") element.style.position = "relative";
}
