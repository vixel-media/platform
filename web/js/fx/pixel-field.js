/*
  Campo de pixeles: cuadraditos de la paleta flotando a distintas
  profundidades detrás del contenido. Los más "cercanos" son más grandes,
  más rápidos y se mueven más con el mouse (paralaje: eso da la idea de
  espacio 3D con objetos 2D). Algunos se desarman en 4 pixeles al morir.

  Uso en HTML: <section data-pixel-field>
*/
import { createCanvas, watchInView, palette, random, snap, steppedAlpha, motionOn } from "./core.js";

const DENSITY = 1 / 15000; // un pixel cada 15.000 px² de pantalla
const MAX_PARTICLES = 90;

export function createPixelField(host) {
  const layer = createCanvas("fx-field");
  host.prepend(layer.canvas);
  watchInView(host, layer);

  let particles = [];
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

  function pickColor() {
    const { orange, red, yellow } = palette();
    const r = Math.random();
    return r < 0.5 ? orange : r < 0.8 ? red : yellow;
  }

  function spawn(p = {}) {
    const z = random(0.15, 1); // 0 = lejos, 1 = cerca
    return Object.assign(p, {
      x: random(0, layer.width),
      y: random(0, layer.height),
      z,
      size: Math.max(2, snap(2 + z * 9, 2)),
      speed: 4 + z * 16,
      age: 0,
      life: random(4, 10),
      color: pickColor(),
      breaks: Math.random() < 0.4, // se desarma al final de su vida
    });
  }

  function resize() {
    const { width, height } = host.getBoundingClientRect();
    layer.resize(width, height);
    const count = Math.min(MAX_PARTICLES, Math.round(width * height * DENSITY));
    particles = Array.from({ length: count }, () => {
      const p = spawn();
      p.age = random(0, p.life); // que no nazcan todos juntos
      return p;
    });
    if (!motionOn()) update(0, true); // en pausa: un cuadro quieto
  }

  new ResizeObserver(resize).observe(host);

  window.addEventListener(
    "pointermove",
    (event) => {
      pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true },
  );

  document.addEventListener("themechange", () => {
    for (const p of particles) p.color = pickColor();
    if (!motionOn()) update(0, true);
  });

  // force = dibujar aunque no esté en pantalla (cuadro quieto en pausa)
  function update(dt, force = false) {
    if (!force && !layer.inView) return;
    const { ctx } = layer;
    layer.clear();

    const ease = Math.min(1, dt * 3);
    pointer.x += (pointer.targetX - pointer.x) * ease;
    pointer.y += (pointer.targetY - pointer.y) * ease;

    for (const p of particles) {
      p.age += dt;
      p.y -= p.speed * dt;
      if (p.age > p.life || p.y < -20) spawn(p);

      const t = p.age / p.life;
      const fade = t < 0.2 ? t / 0.2 : t > 0.75 ? (1 - t) / 0.25 : 1;
      const x = snap(p.x + pointer.x * 22 * p.z, 2);
      const y = snap(p.y + pointer.y * 14 * p.z, 2);

      ctx.globalAlpha = steppedAlpha(fade) * (0.12 + 0.4 * p.z);
      ctx.fillStyle = p.color;

      if (p.breaks && t > 0.7) {
        // Se parte en 4 pixeles que se separan
        const half = Math.max(2, snap(p.size / 2, 2));
        const gap = snap(((t - 0.7) / 0.3) * p.size, 2);
        ctx.fillRect(x - gap, y - gap, half, half);
        ctx.fillRect(x + half + gap, y - gap, half, half);
        ctx.fillRect(x - gap, y + half + gap, half, half);
        ctx.fillRect(x + half + gap, y + half + gap, half, half);
      } else {
        ctx.fillRect(x, y, p.size, p.size);
      }
    }
    ctx.globalAlpha = 1;
  }

  return { update, still: () => update(0, true) };
}
