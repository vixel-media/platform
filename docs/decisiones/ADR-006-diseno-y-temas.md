# ADR-006 · Tokens de diseño, modo claro/oscuro y fuentes locales

- Estado: Aceptada
- Fecha: 2026-12-04

## Contexto

La marca (Vixel Media) es provisoria y la identidad visual pide siempre modo claro y oscuro. Las fuentes son Montserrat (títulos) y Hind Madurai (texto).

## Decisión

- **Tokens:** cada valor de diseño se define una vez como variable de CSS en `web/css/tokens.css`. Los colores se nombran por rol (`--color-action-bg`), no por color (`--naranja`).
- **Temas:** cada color por rol usa `light-dark(claro, oscuro)`. Sin elección de la persona, el tema sigue al dispositivo; el botón guarda la elección en el navegador (`js/theme.js`).
- **Contraste:** el texto común cumple la norma WCAG AA. Por eso los botones son rojo con texto blanco en modo claro y naranja con texto oscuro en modo oscuro: el texto blanco sobre naranja no se lee bien.
- **Fuentes locales:** los archivos de las fuentes viven en `web/fonts/`, en lugar de pedirlas a Google Fonts.

## Consecuencias

- Un cambio de marca toca un solo archivo.
- `light-dark()` necesita navegadores de 2024 en adelante; en uno más viejo la página se ve, pero sin colores de marca.
- Sin conexiones externas: la página carga más rápido y no comparte datos de visitas con terceros.

## Revisar cuando

Se valide la marca definitiva o se arme un sistema de diseño compartido con otras piezas (redes, presentaciones).
