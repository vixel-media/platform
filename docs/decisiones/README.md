# Decisiones de arquitectura (ADR)

Un **ADR** (registro de decisión de arquitectura) es una nota corta que dice qué se decidió y por qué. Sirve para que, dentro de seis meses, nadie tenga que adivinar por qué el código es como es.

## Reglas

- Una decisión por archivo, numeradas en orden: `ADR-008-nombre-corto.md`.
- Un ADR aceptado no se borra ni se reescribe. Si la decisión cambia, se escribe uno nuevo que dice "reemplaza al ADR-00X", y el viejo pasa a estado *Reemplazada*.
- Se escribe cuando una decisión cuesta cambiar después. Los cambios fáciles no necesitan ADR.

## Índice

| ADR | Decisión | Estado |
|---|---|---|
| [001](ADR-001-github-pages.md) | GitHub Pages como hosting de las etapas 1 y 2 | Aceptada |
| [002](ADR-002-html-css-js-sin-build.md) | HTML, CSS y JS sin herramienta de construcción | Aceptada |
| [003](ADR-003-contrato-y-adaptador.md) | Contrato de datos y adaptador de envío | Aceptada |
| [004](ADR-004-organizacion-y-monorepo.md) | Organización `vixel-media` y repositorio público único | Aceptada |
| [005](ADR-005-convenciones.md) | Idioma, ramas, commits y versiones | Aceptada |
| [006](ADR-006-diseno-y-temas.md) | Tokens de diseño, modo claro/oscuro y fuentes locales | Aceptada |
| [007](ADR-007-sin-persistencia-ni-analitica.md) | Etapa 1 sin guardar datos ni analítica; UTM en el registro | Aceptada |
| [008](ADR-008-efectos-visuales.md) | Efectos visuales como mejora progresiva | Aceptada (en parte reemplazada por 009) |
| [009](ADR-009-resplandor-de-pixeles.md) | Resplandor de pixeles detrás del objeto | Aceptada |

## Plantilla

```markdown
# ADR-00X · Título corto

- Estado: Propuesta | Aceptada | Reemplazada por ADR-00Y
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
