# ADR-007 · Etapa 1 sin guardar datos ni analítica; UTM en el registro

- Estado: Aceptada hasta publicar el sitio en el dominio (Etapa 1, Tareas 5 y 6)
- Fecha: 2026-12-04

## Contexto

En la etapa 1 la página no se difunde: sirve para explorar el desarrollo, no para captar personas. Guardar registros o medir visitas no aporta información y suma conexiones.

## Decisión

- El adaptador de la etapa 1 (`submit-local.js`) solo muestra el registro en la consola del navegador.
- Sin herramientas de analítica.
- El registro ya incluye las etiquetas UTM del link, para que el contrato esté listo cuando haya visitas reales.
- La página lleva `noindex` para que los buscadores no la muestren.

## Consecuencias

- Ningún dato personal sale del navegador: no hace falta texto legal todavía (`consent_version = "borrador-0"`).
- Si alguien real completara el formulario, ese registro se perdería. Por eso la página no se difunde.

## Revisar cuando

Se quiera compartir el link. Antes de hacerlo: elegir el destino de la etapa 2, escribir el texto de privacidad y quitar `noindex`.
