# ADR-001 · GitHub Pages como hosting de las etapas 1 y 2

- Estado: Aceptada. La reemplaza el [ADR-010](ADR-010-cloudflare-y-dominio.md) cuando el sitio esté publicado en el dominio (Etapa 1)
- Fecha: 2026-12-04

## Contexto

La etapa 1 es una página estática (HTML, CSS y JS sin servidor). Hace falta publicarla gratis y con el menor trabajo posible, y aprender en el camino un flujo de publicación automática.

## Decisión

Publicar la carpeta `web/` en GitHub Pages con un workflow de GitHub Actions (`.github/workflows/deploy-pages.yml`) que corre cada vez que cambia `web/` en `main`.

## Consecuencias

- Gratis y sin servidores que mantener.
- Con el plan gratis, el repositorio tiene que ser público.
- GitHub no permite usar Pages como hosting de un negocio online o de un servicio de software, ni para datos sensibles como contraseñas o tarjetas ([límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)). Por eso es un hosting de transición.
- Un solo ambiente: lo que entra a `main` se publica. No hay vista previa por Pull Request.

## Revisar cuando

Llegue la etapa 3 (servidor propio, cuentas de usuario o cobros), o haga falta un ambiente de pruebas separado. La mudanza es copiar `web/` a un hosting pago.
