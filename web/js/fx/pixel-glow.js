/*
  Resplandor de pixeles: una "llama digital" alrededor de un objeto.

  Se dibuja DETRÁS del objeto: el objeto siempre se ve completo y la llama
  solo asoma por fuera de su contorno. Tiene dos capas:
  - Brasas: un anillo de pixeles pegado al contorno que titila (el resplandor).
  - Llamas: pixeles que nacen en el contorno, suben, pasan de amarillo a
    naranja y a rojo, y se apagan.

  Viento: si el objeto se mueve (flota, se inclina), las llamas no lo siguen
  al instante. Quedan un poco atrás y se inclinan hacia el lado contrario,
  como empujadas por el aire.

  Uso en HTML:
    <img src="logo.png" data-pixel-glow>       sigue la silueta EXTERIOR del PNG:
                                               sin aura en huecos (ojos), entre patas
                                               ni por debajo; los ojos no dejan ver
                                               nada de lo que hay detrás
    <div data-pixel-glow="top right">          bordes elegidos de una caja
  Opciones:
    data-glow-height="70"    altura máxima de las llamas (px)
    data-glow-density="1"    cantidad relativa de pixeles (0.5 = la mitad)
    data-glow-pixel="4"      tamaño del pixel (px)
*/
import {
  createCanvas,
  watchInView,
  palette,
  effectiveBackground,
  random,
  snap,
  steppedAlpha,
  ensurePositioned,
  motionOn,
} from "./core.js";

const SAMPLE = 48; // resolución con la que se lee la silueta de una imagen
const WIND = 0.9; // cuánto empuja el movimiento del objeto a las llamas
const INERTIA = 0.75; // cuánto se quedan atrás las llamas cuando el objeto se mueve (0 a 1)
const MAX_WIND = 140; // px/s
const EMBER_ROWS = [
  // fila 1 (pegada al borde) → fila 3 (la más lejana): probabilidad, opacidad
  { chance: 0.7, alpha: 0.65 },
  { chance: 0.35, alpha: 0.4 },
  { chance: 0.15, alpha: 0.22 },
];
const SIDES = ["top", "right", "bottom", "left"];

/*
  "Calor" a lo largo del contorno: dos ondas que se desplazan con el tiempo.
  Donde vale cerca de 1 nacen más llamas, más altas, y las brasas brillan más.
  Así aparecen lenguas de fuego que cambian de lugar.
*/
function heat(x, y, time) {
  return 0.5 + 0.5 * Math.sin((x + y) * 0.045 + time * 1.6) * Math.sin((x - y) * 0.017 - time * 0.9 + 1.3);
}
const NORMALS = { top: [0, -1], right: [1, 0], bottom: [0, 1], left: [-1, 0] };

/*
  Silueta simplificada para el resplandor de una imagen:
  1. "Cierre": engorda la silueta y la vuelve a afinar. Rellena huecos
     angostos (entre patas, entre antenas) sin cambiar el contorno exterior.
  2. Rellena los huecos cerrados (como los ojos): todo lo transparente
     que no se alcanza desde el borde de la imagen pasa a ser "adentro".
  Así el resplandor sigue solo el contorno de afuera, sin recorrer cada borde.
*/
const CLOSE_RADIUS = 3; // en celdas de la grilla de SAMPLE x SAMPLE

function simplifySilhouette(raw) {
  const at = (grid, x, y) => x >= 0 && y >= 0 && x < SAMPLE && y < SAMPLE && grid[y * SAMPLE + x] === 1;
  const morph = (grid, test) => {
    const out = new Uint8Array(grid.length);
    for (let y = 0; y < SAMPLE; y++) {
      for (let x = 0; x < SAMPLE; x++) out[y * SAMPLE + x] = test(grid, x, y) ? 1 : 0;
    }
    return out;
  };
  const anyNear = (grid, x, y) => {
    for (let dy = -CLOSE_RADIUS; dy <= CLOSE_RADIUS; dy++) {
      for (let dx = -CLOSE_RADIUS; dx <= CLOSE_RADIUS; dx++) if (at(grid, x + dx, y + dy)) return true;
    }
    return false;
  };
  const allNear = (grid, x, y) => {
    for (let dy = -CLOSE_RADIUS; dy <= CLOSE_RADIUS; dy++) {
      for (let dx = -CLOSE_RADIUS; dx <= CLOSE_RADIUS; dx++) if (!at(grid, x + dx, y + dy)) return false;
    }
    return true;
  };

  const closed = morph(morph(raw, anyNear), allNear);
  const holes = findHoles(raw);

  // Lo que se alcanza desde el borde sin cruzar la silueta es "afuera"
  const outside = new Uint8Array(raw.length);
  const stack = [];
  for (let i = 0; i < SAMPLE; i++) stack.push([i, 0], [i, SAMPLE - 1], [0, i], [SAMPLE - 1, i]);
  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= SAMPLE || y >= SAMPLE) continue;
    const i = y * SAMPLE + x;
    if (outside[i] || closed[i]) continue;
    outside[i] = 1;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  return { shape: outside.map((value) => (value ? 0 : 1)), holes };
}

// Huecos cerrados de la imagen original (los ojos): transparentes y rodeados de silueta.
// Se devuelven engordados 1 celda para taparlos enteros (el borde extra queda detrás de la imagen).
function findHoles(raw) {
  const outside = new Uint8Array(raw.length);
  const stack = [];
  for (let i = 0; i < SAMPLE; i++) stack.push([i, 0], [i, SAMPLE - 1], [0, i], [SAMPLE - 1, i]);
  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= SAMPLE || y >= SAMPLE) continue;
    const i = y * SAMPLE + x;
    if (outside[i] || raw[i]) continue;
    outside[i] = 1;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  const cells = [];
  for (let y = 0; y < SAMPLE; y++) {
    for (let x = 0; x < SAMPLE; x++) {
      const i = y * SAMPLE + x;
      if (raw[i] || outside[i]) continue;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) cells.push([x + dx, y + dy]);
    }
  }
  return cells;
}

export function createPixelGlow(element) {
  const isImage = element.tagName === "IMG";
  const flameHeight = Number(element.dataset.glowHeight) || 70;
  const density = Number(element.dataset.glowDensity) || 1;
  const px = Number(element.dataset.glowPixel) || 4;
  const sides = isImage
    ? []
    : (element.dataset.pixelGlow || SIDES.join(" ")).split(/\s+/).filter((side) => SIDES.includes(side));

  const host = element.parentElement;
  ensurePositioned(host);
  const layer = createCanvas("fx-glow");
  host.insertBefore(layer.canvas, element); // effects.css lo manda detrás (z-index: -1)
  watchInView(element, layer);

  // Referencia para medir el movimiento del objeto sin contar el scroll
  const frame = element.closest("section") || document.body;

  let width = 0;
  let height = 0;
  let pad = { top: 0, right: 0, bottom: 0, left: 0 };
  let shape = null; // imágenes: silueta simplificada (1 = adentro), sin huecos internos
  let shapeBottom = 0; // última fila que ocupa la silueta
  let holes = []; // celdas de los huecos cerrados (ojos)
  let backdrop = null; // color del fondo de la página detrás del objeto
  let emitters = []; // puntos del contorno con su dirección hacia afuera
  let embers = []; // anillo de brasas
  let particles = [];
  let last = null;
  let ready = false;
  const wind = { x: 0, y: 0 };

  /* ---------- Contorno ---------- */

  function readSilhouette() {
    const probe = document.createElement("canvas");
    probe.width = SAMPLE;
    probe.height = SAMPLE;
    const pctx = probe.getContext("2d", { willReadFrequently: true });
    pctx.drawImage(element, 0, 0, SAMPLE, SAMPLE);
    try {
      const { data } = pctx.getImageData(0, 0, SAMPLE, SAMPLE);
      const raw = new Uint8Array(SAMPLE * SAMPLE);
      for (let i = 0; i < raw.length; i++) raw[i] = data[i * 4 + 3] > 128 ? 1 : 0;
      ({ shape, holes } = simplifySilhouette(raw));
      for (let i = 0; i < shape.length; i++) if (shape[i]) shapeBottom = Math.floor(i / SAMPLE);
      return true;
    } catch {
      return false; // imagen de otro origen o abierta como archivo: sin resplandor
    }
  }

  const opaque = (x, y) => x >= 0 && y >= 0 && x < SAMPLE && y < SAMPLE && shape[y * SAMPLE + x] === 1;

  function buildFromImage() {
    const cw = width / SAMPLE;
    const ch = height / SAMPLE;
    const size = Math.ceil(Math.max(cw, ch));
    emitters = [];
    embers = [];

    for (let y = 0; y < SAMPLE; y++) {
      for (let x = 0; x < SAMPLE; x++) {
        if (opaque(x, y)) {
          let nx = 0;
          let ny = 0;
          if (!opaque(x - 1, y)) nx -= 1;
          if (!opaque(x + 1, y)) nx += 1;
          if (!opaque(x, y - 1)) ny -= 1;
          if (!opaque(x, y + 1)) ny += 1;
          if (nx || ny) {
            const length = Math.hypot(nx, ny);
            const point = { x: (x + 0.5) * cw, y: (y + 0.5) * ch, nx: nx / length, ny: ny / length };
            // El fuego sube: nace en los bordes de arriba y de los costados, nunca abajo
            const weight = point.ny < -0.5 ? 4 : point.ny > 0.5 ? 0 : 2;
            for (let k = 0; k < weight; k++) emitters.push(point);
          }
          continue;
        }
        // Debajo de la silueta no hay resplandor (el fuego sube)
        if (y > shapeBottom) continue;
        // Celda transparente: ¿qué tan cerca está de la silueta? (1 a 3 celdas)
        let level = 0;
        for (let r = 1; r <= EMBER_ROWS.length && !level; r++) {
          for (let dy = -r; dy <= r && !level; dy++) {
            for (let dx = -r; dx <= r; dx++) {
              if (opaque(x + dx, y + dy)) {
                level = r;
                break;
              }
            }
          }
        }
        if (level && Math.random() < EMBER_ROWS[level - 1].chance * 0.85) {
          embers.push({ x: x * cw, y: y * ch, size, level, flick: 1 });
        }
      }
    }
    return 110;
  }

  // ¿El punto cae dentro de la silueta? (ahí no se dibuja: así nada se ve por los ojos)
  function insideShape(x, y) {
    if (!shape) return false;
    const gx = Math.floor((x / width) * SAMPLE);
    const gy = Math.floor((y / height) * SAMPLE);
    return opaque(gx, gy);
  }

  function buildFromBox() {
    emitters = [];
    embers = [];
    let perimeter = 0;

    for (const side of sides) {
      const [nx, ny] = NORMALS[side];
      const horizontal = side === "top" || side === "bottom";
      const length = horizontal ? width : height;
      perimeter += length;

      const weight = side === "top" ? 4 : side === "bottom" ? 1 : 2;

      for (let along = 0; along < length; along += px) {
        const x = horizontal ? along : side === "left" ? 0 : width;
        const y = horizontal ? (side === "top" ? 0 : height) : along;
        for (let k = 0; k < weight; k++) emitters.push({ x, y, nx, ny });

        // Brasas en filas cada vez más ralas, por fuera del borde
        EMBER_ROWS.forEach(({ chance }, row) => {
          if (Math.random() > chance * 0.75) return;
          const offset = side === "top" || side === "left" ? -(row + 1) * px : row * px;
          embers.push({
            x: horizontal ? along : x + offset,
            y: horizontal ? y + offset : along,
            size: px,
            level: row + 1,
            flick: 1,
          });
        });
      }
    }
    return (perimeter / px) * 0.6;
  }

  /* ---------- Llamas ---------- */

  let clock = 0; // tiempo actual, para el calor

  function spawn(p, randomAge = false) {
    // Prueba hasta 4 puntos y se queda con el primero "caliente"
    let e = emitters[Math.floor(Math.random() * emitters.length)];
    let h = heat(e.x, e.y, clock);
    for (let tries = 0; tries < 3 && Math.random() > h; tries++) {
      e = emitters[Math.floor(Math.random() * emitters.length)];
      h = heat(e.x, e.y, clock);
    }
    const out = random(0, px * 2);
    const life = random(0.55, 1.25) * (flameHeight / 60);
    const rise = (random(0.45, 1) * (0.55 + 0.45 * h) * flameHeight) / life; // más alto donde hay calor
    return Object.assign(p, {
      x: e.x + e.nx * out,
      y: e.y + e.ny * out,
      vx: e.nx * random(4, 14) + random(-6, 6),
      vy: e.ny * random(4, 12) - rise,
      age: randomAge ? random(0, life) : 0,
      life,
      phase: random(0, Math.PI * 2),
      sway: random(4, 12),
    });
  }

  /* ---------- Tamaño y posición ---------- */

  function layout() {
    width = element.offsetWidth;
    height = element.offsetHeight;
    if (!width || !height) return;

    if (isImage) {
      pad = { top: flameHeight + px * 2, right: flameHeight * 0.6, bottom: px * 4, left: flameHeight * 0.6 };
    } else {
      const band = px * 4;
      const sideways = sides.includes("left") || sides.includes("right");
      pad = {
        top: sides.includes("top") || sideways ? flameHeight + band : 0,
        right: sides.includes("right") ? band + flameHeight * 0.5 : 0,
        bottom: sides.includes("bottom") ? band : 0,
        left: sides.includes("left") ? band + flameHeight * 0.5 : 0,
      };
    }

    layer.resize(width + pad.left + pad.right, height + pad.top + pad.bottom);
    layer.canvas.style.left = `${element.offsetLeft - pad.left}px`;
    layer.canvas.style.top = `${element.offsetTop - pad.top}px`;

    const baseCount = isImage ? buildFromImage() : buildFromBox();
    if (!emitters.length) return;
    particles = Array.from({ length: Math.round(baseCount * density) }, () => spawn({}, true));
    last = null;
    ready = true;
    if (!motionOn()) draw(0, 0, true); // en pausa: un cuadro quieto
  }

  /* ---------- Dibujo ---------- */

  function measureMotion(dt) {
    const rect = element.getBoundingClientRect();
    const ref = frame.getBoundingClientRect();
    const pos = { x: rect.left - ref.left + rect.width / 2, y: rect.top - ref.top + rect.height / 2 };

    if (last) {
      const dx = pos.x - last.x;
      const dy = pos.y - last.y;
      if (Math.abs(dx) < 80 && Math.abs(dy) < 80) {
        // Inercia: las llamas ya encendidas no siguen al objeto del todo
        for (const p of particles) {
          p.x -= dx * INERTIA;
          p.y -= dy * INERTIA;
        }
        // Viento: empuja hacia el lado contrario al movimiento
        const ease = Math.min(1, dt * 5);
        const clamp = (v) => Math.max(-MAX_WIND, Math.min(MAX_WIND, v));
        wind.x += (clamp((-dx / dt) * WIND) - wind.x) * ease;
        wind.y += (clamp((-dy / dt) * WIND) - wind.y) * ease;
      }
    }
    last = pos;
  }

  function draw(dt, time, force = false) {
    if (!ready || (!force && !layer.inView)) return;
    if (dt > 0) measureMotion(dt);

    const { ctx } = layer;
    const colors = palette();
    const strength = Math.min(1, density);
    layer.clear();
    ctx.save();
    ctx.translate(pad.left, pad.top);

    if (dt > 0) clock = time;
    const emberColors = [colors.yellow, colors.orange, colors.red];

    // 0. Los ojos (huecos cerrados) se tapan con el color de fondo:
    //    sobre un fondo liso se ven igual, pero ya nada se ve a través de ellos
    if (holes.length) {
      backdrop ??= effectiveBackground(host);
      ctx.globalAlpha = 1;
      ctx.fillStyle = backdrop;
      const cw = width / SAMPLE;
      const ch = height / SAMPLE;
      for (const [x, y] of holes) ctx.fillRect(Math.floor(x * cw), Math.floor(y * ch), Math.ceil(cw) + 1, Math.ceil(ch) + 1);
    }

    // 1. Brasas pegadas al contorno (el resplandor), más vivas donde hay calor
    for (const e of embers) {
      if (dt > 0 && Math.random() < dt * 4) e.flick = random(0.35, 1);
      const glow = EMBER_ROWS[e.level - 1].alpha * e.flick * (0.25 + 0.75 * heat(e.x, e.y, clock)) * strength;
      if (glow < 0.06) continue; // casi invisible: no se dibuja
      ctx.globalAlpha = steppedAlpha(glow);
      ctx.fillStyle = emberColors[e.level - 1];
      ctx.fillRect(e.x, e.y, e.size, e.size);
    }

    // 2. Llamas que suben
    for (const p of particles) {
      if (dt > 0) {
        p.age += dt;
        if (p.age > p.life) spawn(p);
        const sway = Math.sin(time * 7 + p.phase) * p.sway;
        p.x += (p.vx + wind.x + sway) * dt;
        p.y += (p.vy + wind.y) * dt;
        p.vy -= 20 * dt; // el aire caliente acelera hacia arriba
      }
      if (isImage && insideShape(p.x, p.y)) continue;
      const t = p.age / p.life;
      ctx.globalAlpha = steppedAlpha(1 - t);
      ctx.fillStyle = t < 0.3 ? colors.yellow : t < 0.62 ? colors.orange : colors.red;
      // La llama se afina al subir: grande en la base, chica en la punta
      const size = t < 0.25 ? px * 1.5 : t < 0.55 ? px : Math.max(2, px / 2);
      ctx.fillRect(snap(p.x, px / 2), snap(p.y, px / 2), size, size);
    }

    ctx.restore();
    ctx.globalAlpha = 1;
  }

  /* ---------- Arranque ---------- */

  document.addEventListener("themechange", () => {
    backdrop = null;
    if (!motionOn()) requestAnimationFrame(() => draw(0, 0, true));
  });

  if (isImage) {
    const setup = () => {
      if (!readSilhouette()) return;
      layout();
      new ResizeObserver(layout).observe(element);
    };
    if (element.complete && element.naturalWidth) setup();
    else element.addEventListener("load", setup, { once: true });
  } else {
    new ResizeObserver(layout).observe(element);
    new ResizeObserver(layout).observe(host);
  }

  return { update: (dt, time) => draw(dt, time), still: () => draw(0, 0, true) };
}
