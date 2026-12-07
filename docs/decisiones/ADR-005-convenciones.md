# ADR-005 · Idioma, ramas, commits y versiones

- Estado: Aceptada
- Fecha: 2026-12-04

## Contexto

Es más barato fijar convenciones con un repositorio vacío que ordenar uno desprolijo. Además, el proyecto sirve para practicar el flujo profesional.

## Decisión

- **Idioma:** código (nombres de archivos, variables, funciones, commits) en inglés; documentación y comentarios en español; la landing habla con voseo.
- **Ramas:** `main` es lo publicado. Cada tarea va en su propia rama con prefijo (`feat/`, `fix/`, `docs/`, `chore/`) y entra a `main` solo por Pull Request.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/): `tipo: descripción`.
- **Versiones:** [SemVer](https://semver.org/lang/es/) con etiquetas de Git. Cada etapa cerrada es una versión menor: `v0.1.0` (etapa 1), `v0.2.0` (etapa 2). El `0` inicial avisa que todavía no es estable.

## Consecuencias

- El inglés en el código facilita sumar gente y usar librerías; el español en los documentos facilita entender las decisiones.
- Los PR dejan registro de qué cambió y por qué, aunque haya una sola persona.
- Los mensajes de commit con formato permiten, más adelante, generar el historial de cambios de forma automática.

## Revisar cuando

Se sume otra persona al equipo (ahí conviene proteger `main` para que solo acepte PR aprobados).
