# ADR-009 · Resplandor de pixeles detrás del objeto

- Estado: Aceptada
- Fecha: 2026-12-07
- Reemplaza: la parte de "bordes que se disuelven" y "halo" del [ADR-008](ADR-008-efectos-visuales.md)

## Contexto

La primera versión de los bordes pixelados pintaba "agujeros" sobre el objeto con el color del fondo. Al verla, el tablero de la portada parecía comido por los pixeles. El criterio de diseño es otro: el efecto tiene que verse como un **resplandor exterior**, casi una llama de pixeles, que se mueve como empujada por el viento cuando el objeto se mueve. Y **los objetos nunca deben verse incompletos**.

## Decisión

- Un solo efecto, `js/fx/pixel-glow.js`, reemplaza a `pixel-edge.js` y `pixel-halo.js`. Se activa con `data-pixel-glow`:
  - en una imagen PNG, sigue su silueta;
  - en una caja, sigue los lados que se indiquen (por ejemplo, `data-pixel-glow="top right"`).
- **El lienzo va detrás del objeto** (`z-index: -1`). Lo que cae sobre el objeto queda tapado, así que la llama solo asoma por fuera.
- **Dos capas:**
  - *brasas*: hasta 3 filas de pixeles pegados al contorno, cada una más rala;
  - *llamas*: pixeles que suben, pasan de amarillo a naranja y a rojo, y se afinan hasta apagarse.
- **Focos de calor:** dos ondas que recorren el contorno deciden dónde nacen más llamas y dónde brillan más las brasas. Así se forman lenguas de fuego que cambian de lugar.
- **Viento:** se mide cuánto se movió el objeto en cada cuadro, sin contar el scroll. Las llamas ya encendidas se quedan un 75% atrás y reciben un empuje hacia el lado contrario al movimiento.
- **Composición:** en la escena de la portada, la mascota flota al costado del tablero, así su llama sube por el espacio libre y no cruza por delante del tablero.

## Consecuencias

- Verificado: el interior del tablero y de la sección se ve igual con y sin llamas (5 pixeles de 46.000 difieren en 1 tono de 255, por redondeo del navegador).
- Funciona sobre cualquier fondo, porque no pinta encima del objeto.
- La llama de un objeto que está delante (la mascota) sí puede pasar por delante de uno que está detrás. Por eso cuenta la ubicación en la escena.
- Medir el movimiento obliga a leer la posición de cada objeto en cada cuadro. Con 3 objetos el costo es mínimo; con muchos más convendría revisarlo.

## Revisar cuando

Se quiera aplicar el resplandor a muchos elementos a la vez, o una medición en celulares reales muestre que la página se pone lenta.
