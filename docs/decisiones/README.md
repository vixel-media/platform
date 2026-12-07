# Decisiones de arquitectura (ADR)

Un **ADR** (registro de decisión de arquitectura) es una nota corta que dice qué se decidió y por qué. Sirve para que, dentro de seis meses, nadie tenga que adivinar por qué el código es como es.

## Reglas

- Una decisión por archivo, numeradas en orden: `ADR-013-nombre-corto.md`.
- Un ADR aceptado no se borra ni se reescribe. Si la decisión cambia, se escribe uno nuevo que dice "reemplaza al ADR-00X", y el viejo pasa a estado *Reemplazada*.
- Se escribe cuando una decisión cuesta cambiar después. Los cambios fáciles no necesitan ADR.
- Estado **Propuesta**: la decisión está escrita y razonada, pero falta confirmarla (por ejemplo, al cerrar la Etapa 0). Puede cambiar sin escribir un ADR nuevo.

## Índice

| ADR | Decisión | Estado |
|---|---|---|
| [001](ADR-001-github-pages.md) | GitHub Pages como hosting inicial | Aceptada; la reemplaza el 010 al publicar en el dominio |
| [002](ADR-002-html-css-js-sin-build.md) | HTML, CSS y JS sin herramienta de construcción | Aceptada para el sitio |
| [003](ADR-003-contrato-y-adaptador.md) | Contrato de datos y adaptador de envío | Aceptada |
| [004](ADR-004-organizacion-y-monorepo.md) | Organización `vixel-media` y repositorio único | Aceptada; visibilidad en revisión (D2) |
| [005](ADR-005-convenciones.md) | Idioma, ramas, commits y versiones | Aceptada |
| [006](ADR-006-diseno-y-temas.md) | Tokens de diseño, modo claro/oscuro y fuentes locales | Aceptada |
| [007](ADR-007-sin-persistencia-ni-analitica.md) | Sitio sin guardar datos ni analítica; UTM en el registro | Aceptada hasta publicar en el dominio |
| [008](ADR-008-efectos-visuales.md) | Efectos visuales como mejora progresiva | Aceptada (en parte reemplazada por 009) |
| [009](ADR-009-resplandor-de-pixeles.md) | Resplandor de pixeles detrás del objeto | Aceptada |
| [010](ADR-010-cloudflare-y-dominio.md) | Cloudflare Workers y DNS en Cloudflare para el sitio | Propuesta |
| [011](ADR-011-supabase.md) | Supabase para base de datos y autenticación; Python para procesar | Propuesta |
| [012](ADR-012-seguridad-y-datos.md) | Seguridad y manejo de datos | Propuesta |

## Plantilla

```markdown
# ADR-00X · Título corto

- Estado: Propuesta | Aceptada | Reemplazada por ADR-0YY
- Fecha: AAAA-MM-DD

## Contexto
Qué problema o situación obliga a decidir.

## Decisión
Qué se decidió, en una o dos frases.

## Consecuencias
Qué se gana, qué se pierde y qué queda condicionado.

## Revisar cuando
La señal que indica que hay que volver a pensarlo.
```
