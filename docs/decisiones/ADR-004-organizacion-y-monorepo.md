# ADR-004 · Organización `vixel-media` y repositorio público único

- Estado: Aceptada. La visibilidad pública se revisa en la Etapa 0 (decisión D2, [ADR-012](ADR-012-seguridad-y-datos.md))
- Fecha: 2026-12-04

## Contexto

El proyecto necesitaba un lugar propio en GitHub, separado de lo personal. Crear una segunda cuenta personal gratis va contra los [términos de GitHub](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), que admiten una sola por persona. Además, el código va a crecer: web hoy, servidor y base de datos después.

## Decisión

- Crear la **organización** `vixel-media` (gratis), con la cuenta personal como dueña.
- Usar **un solo repositorio**, `platform`, público, para todas las partes del proyecto (*monorepo*): `web/` hoy; `api/` y `data/` en la etapa 3.

## Consecuencias

- El proyecto queda separado de la cuenta personal y se puede transferir.
- Los permisos de futuros colaboradores se dan en la organización (base de la etapa 4).
- Al ser público, cualquiera ve el código: nunca se suben claves (`.env` está en `.gitignore`). Sin licencia, verlo no da permiso para reutilizarlo.
- Un solo repositorio: una sola historia y un solo lugar donde buscar, pero el workflow de publicación filtra por carpeta (`web/**`).

## Revisar cuando

Una parte del sistema necesite su propio ritmo de publicación o permisos muy distintos, o haga falta que el código sea privado (requiere plan pago).
