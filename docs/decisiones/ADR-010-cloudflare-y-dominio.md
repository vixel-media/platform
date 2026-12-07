# ADR-010 · Cloudflare Workers y DNS en Cloudflare para el sitio en el dominio

- Estado: Propuesta. Se acepta al cerrar la Etapa 0.
- Fecha: 2026-12-07
- Reemplaza: el [ADR-001](ADR-001-github-pages.md), cuando el sitio esté publicado en el dominio (Etapa 1).

## Contexto

El [documento 01](../proyecto/01-descripcion-y-alcance.md) pide publicar el sitio nuevo en el dominio de la empresa, reducir la dependencia de WordPress y administrar el DNS en Cloudflare. Proponía Cloudflare Pages para el hosting.

Al revisar la documentación de Cloudflare (7/12/2026):
- **Workers para proyectos nuevos:** Pages sigue funcionando, pero las novedades se concentran en Workers, y Cloudflare recomienda usar Workers en lugar de Pages para proyectos nuevos ([buenas prácticas de Workers](https://developers.cloudflare.com/workers/best-practices/workers-best-practices/#use-workers-static-assets-for-new-projects)).
- **Sitio estático sin código:** un Worker puede servir solo archivos estáticos. Alcanza con indicar la carpeta en `assets.directory`.
- **Lo que necesita este sitio:** los pedidos a archivos estáticos son gratis, y los archivos `_redirects` y `_headers` funcionan igual que en Pages ([guía de migración](https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/)).
- **Publicación desde GitHub:** se hace con Workers Builds, con URL de vista previa por Pull Request.
- **Condición para el dominio propio:** en Workers, el dominio tiene que tener su DNS administrado por Cloudflare ([matriz de compatibilidad](https://developers.cloudflare.com/workers/static-assets/compatibility-matrix)).

## Decisión

- **DNS:** los servidores de nombres del dominio pasan a Cloudflare. Antes se copian todos los registros del inventario de la Etapa 0, sobre todo los del correo (MX, SPF, DKIM y DMARC).
- **Hosting:** el sitio se publica como un **Worker con archivos estáticos**, sin código propio. Cloudflare sirve la carpeta `web/` tal cual, sin proceso de build ([ADR-002](ADR-002-html-css-js-sin-build.md)). La configuración vive en `wrangler.jsonc`, en la raíz del repositorio.
- **Publicación:** Workers Builds conectado a `vixel-media/platform`. Lo que entra a `main` se publica; cada Pull Request tiene vista previa.
- **Redirecciones y página de error:** `web/_redirects` para las direcciones viejas de WordPress y `web/404.html` para las que no existen.
- **Transición:** GitHub Pages sigue activo hasta verificar el dominio. Después se desactiva y se borra su workflow.

## Consecuencias

- **Costo:** el hosting del sitio no tiene costo mientras sea estático.
- **Vista previa:** cada Pull Request se puede ver publicado antes de unirlo. Era la limitación principal del ADR-001.
- **Repositorio privado:** Cloudflare publica también desde repositorios privados, así que deja de existir la obligación de tener el repositorio público ([ADR-012](ADR-012-seguridad-y-datos.md)).
- **Riesgo del DNS:** mover los servidores de nombres es el paso más delicado de todo el proyecto. Se mitiga con el inventario previo, la prueba de correo y el plan de vuelta atrás de la Etapa 1.
- **Un archivo más** en el repositorio (`wrangler.jsonc`).
- **Plan B:** si por algún motivo conviniera Pages, la migración es chica, porque el sitio es solo una carpeta de archivos.

## Revisar cuando

Cloudflare cambie sus planes o recomendaciones. También cuando el sitio necesite lógica del lado del servidor: en ese caso se agrega un script al mismo Worker.
