# ADR-002 · HTML, CSS y JS sin herramienta de construcción

- Estado: Aceptada para el sitio (`web/`). La aplicación privada (Etapa 3) tendrá su propia decisión (D5)
- Fecha: 2026-12-04

## Contexto

La landing tiene una sola página y un formulario. Una herramienta de construcción (como Astro o Vite: programas que procesan el código antes de publicarlo) suma potencia, pero también instalaciones, configuración y pasos que hay que aprender antes de escribir la primera línea útil.

## Decisión

Escribir HTML, CSS y JavaScript "a mano", sin instalar nada. El JavaScript usa módulos nativos del navegador (`<script type="module">`, `import` y `export`) para separar el código en archivos.

## Consecuencias

- Lo que está en el repositorio es exactamente lo que se publica: fácil de entender y de depurar.
- Para probar en la compu hace falta un servidor local (`py -m http.server`), porque el navegador bloquea los módulos abiertos como archivo suelto.
- Sin componentes reutilizables: si la web pasa a tener muchas páginas, se repite HTML.

## Revisar cuando

La web tenga más de 3 o 4 páginas con partes repetidas (encabezado, pie), o haga falta procesar archivos antes de publicar. Como el CSS ya está en variables y el JS en módulos, la migración es gradual.
