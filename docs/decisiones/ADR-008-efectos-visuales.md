# ADR-008 · Efectos visuales como mejora progresiva

- Estado: Aceptada. Bordes y halo reemplazados por el [ADR-009](ADR-009-resplandor-de-pixeles.md)
- Fecha: 2026-12-07

## Contexto

La identidad de Vixel Media pide un estilo digital pixelado: objetos 2D en un espacio 3D (2.5D), bordes que se disuelven en pixeles y glitches. Las animaciones pueden afectar tres cosas:
- el **rendimiento**, sobre todo en celulares;
- la **accesibilidad**, porque hay personas a las que el movimiento les molesta o las marea;
- el **mantenimiento**, si el código queda desparramado.

## Decisión

- **Dónde viven:** en `web/js/fx/` (un módulo por efecto) y en `web/css/effects.css`, sin librerías externas.
- **Cómo se activan:** desde el HTML, con atributos `data-*`. Sumar un efecto a otro elemento es agregar un atributo, sin tocar JavaScript.

  | Atributo | Efecto |
  |---|---|
  | `data-pixel-field` | Campo de pixeles con profundidad (fondo) |
  | `data-pixel-edge="lados"` | Borde que se disuelve en pixeles |
  | `data-pixel-halo` | Halo de pixeles alrededor de una imagen PNG |
  | `data-tilt` | Escena 2.5D que se inclina con el mouse |
  | `data-glitch` / `data-glitch="auto"` | Glitch al pasar el mouse / además, cada tanto |
  | `data-reveal` | Aparición desde la profundidad al hacer scroll |

- **Mejora progresiva:** sin JavaScript la página se ve completa, solo que quieta. Ningún contenido depende de un efecto.
- **Movimiento:** la preferencia vive en `<html data-motion="on|off">` (`js/motion.js`). Respeta la opción "reducir movimiento" del dispositivo, y hay un botón para pausar, como pide la pauta WCAG 2.2.2. En pausa, los efectos quedan como un cuadro quieto.
- **Rendimiento:**
  - un único `requestAnimationFrame` para todos los efectos;
  - no se dibuja nada fuera de pantalla ni con la pestaña oculta;
  - la densidad de pantalla se limita a 2x.
- **Destellos:** los glitches duran 0,45 s, ocupan áreas chicas y se separan entre 5 y 11 s, para no generar destellos riesgosos (pauta WCAG 2.3.1).

## Consecuencias

- Probado a 60 cuadros por segundo en compu y en celular (emulado), en modo claro y oscuro.
- Unas 1.200 líneas más para mantener, ordenadas en módulos chicos.
- El halo lee la silueta del PNG: si cambia el logo, el halo sigue la forma nueva. Necesita servidor (no funciona abriendo el archivo con doble clic, como el resto del JS).
- Los bordes rotos se dibujan pintando "agujeros" con el color de fondo de afuera. Funciona sobre fondos lisos; sobre una foto se notaría.

## Revisar cuando

La web tenga más páginas, o una medición en celulares reales (por ejemplo, con Lighthouse) muestre que la página se pone lenta.
