# Arquitectura de `platform`

Actualizada: 7/12/2026 · Etapa actual: **1 · Vitrina**

Este documento describe cómo está pensado el código a largo plazo, para que cada etapa se construya chica sin cerrar puertas. Cada decisión puntual, con su porqué, está en [`decisiones/`](decisiones/README.md).

## Principio

Construimos poco, pero dejamos **costuras** en los lugares donde ya sabemos que algo va a cambiar. Así cada etapa nueva se conecta sin reescribir la anterior.

Regla para decidir: **lo que cuesta mucho cambiar se piensa ahora; lo que es fácil de cambiar se cambia cuando haga falta.**

| Cuesta mucho cambiar (se piensa ahora) | Es fácil de cambiar (se decide cuando haga falta) |
|---|---|
| Qué datos personales se piden y con qué permiso | Textos y diseño |
| Nombres de los campos del registro | A dónde se envía el registro |
| Estructura del repositorio | Dónde se aloja una página estática |
| Marca y dominio | Colores puntuales (están en variables) |

## Etapas

Se avanza de etapa cuando se reduce la incertidumbre, no por calendario.

| Etapa | Qué se construye | Qué duda despeja | Señal para pasar a la siguiente |
|---|---|---|---|
| **1 · Vitrina** (actual) | Home de una página de la consultora, con formulario que valida pero no guarda. Publicación automática en GitHub Pages | ¿Funciona el camino del código a la web? ¿Se entiende la propuesta? | Se quiere difundir el link y no se pueden perder registros |
| **2 · Captura** | El adaptador guarda los registros: en Google Sheets como puente, o directo en un hosting pago con servidor propio. Mail de confirmación | ¿Quién se registra y de qué canal viene? | Hace falta más lógica, más volumen o que la persona vuelva a entrar |
| **3 · Producto mínimo** | Servidor propio en Python, base de datos y medición de uso. La web se muda a un hosting pago | ¿Qué hace la gente después de registrarse? | Alguien paga o vuelve seguido |
| **4 · Plataforma** | Cuentas de usuario, permisos, ambientes, seguridad y monitoreo | — | — |

- **Servidor propio (backend):** un programa que corre en una computadora en internet y procesa y guarda datos. Ej.: recibe el formulario, chequea que el mail no esté repetido y lo guarda. Va en Python, que es el lenguaje que se usa para datos e IA en este proyecto.
- **Ambientes:** copias separadas del sistema, una para probar y otra para la gente real. Ej.: se prueba un cambio en "pruebas" sin que a un cliente le llegue un mail roto.

**Límite de GitHub Pages:** con el plan gratis solo publica repositorios públicos, y GitHub no lo permite como hosting de un negocio online o de un servicio de software, ni para datos sensibles como contraseñas o tarjetas ([límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)). Sirve para las etapas 1 y 2; en la 3 la web se muda. Como es una página estática, mudarla es copiar la carpeta `web/` a otro hosting.

## Costuras de la etapa 1

1. **Contrato de datos** (`web/js/contract.js` y [`contrato-registro.md`](contrato-registro.md)): la lista fija de campos del registro y sus reglas. Las columnas de la planilla (etapa 2) y de la base de datos (etapa 3) salen de acá.
2. **Adaptador de envío** (`web/js/submit/`): el formulario no sabe a dónde van los datos. Llama a `submitRegistration(record)` y el archivo `submit/index.js` decide qué adaptador responde. Cambiar de destino es cambiar una línea.
3. **Tokens de diseño** (`web/css/tokens.css`): cada valor de la marca (colores, fuentes, espacios) se escribe una vez. Si la marca cambia, se toca un archivo.
4. **Rutas relativas:** la web funciona igual en `vixel-media.github.io/platform/` y en un dominio propio.
5. **Efectos declarativos** (`web/js/fx/` y `web/css/effects.css`): cada efecto visual se activa con un atributo `data-*` en el HTML y respeta la preferencia de movimiento. Sin JavaScript, la página se ve completa y quieta ([ADR-008](decisiones/ADR-008-efectos-visuales.md)). El resplandor de pixeles se dibuja detrás de los objetos, así nunca los tapa ([ADR-009](decisiones/ADR-009-resplandor-de-pixeles.md)).

Recorrido de un registro:

```
formulario
   │
   ▼
buildRecord()  →  validate()  →  submitRegistration(record)
  (form.js)        (form.js)          │   js/submit/index.js elige el adaptador
                                      ├─ etapa 1: submit-local.js  → consola del navegador
                                      ├─ etapa 2: planilla o servidor (por decidir)
                                      └─ etapa 3+: servidor propio en Python
```

Todos los adaptadores cumplen el mismo contrato: reciben un registro completo y devuelven `{ ok: true }` o `{ ok: false, error }`, sin dejar escapar errores.

## Estructura del repositorio

Un solo repositorio para todo (*monorepo*): hoy tiene la web y la documentación, y ya tiene lugar para lo que viene.

```
platform/
├── web/                     ← lo que se publica
│   ├── index.html
│   ├── css/                 ← tokens.css, base.css, layout.css, effects.css
│   ├── js/
│   │   ├── theme.js         ← modo claro/oscuro
│   │   ├── motion.js        ← animaciones encendidas o en pausa
│   │   ├── contract.js
│   │   ├── form.js
│   │   ├── submit/          ← index.js (enchufe) + adaptadores
│   │   └── fx/              ← efectos visuales (un módulo por efecto)
│   ├── fonts/
│   └── img/                 ← mascota Vixel (5 colores) e ícono .ico
├── docs/
│   ├── ARQUITECTURA.md      ← este documento
│   ├── contrato-registro.md
│   ├── plan-etapa-1.md
│   ├── flujo-git.md
│   └── decisiones/          ← ADR: una nota corta por decisión
├── .github/workflows/       ← publicación automática a GitHub Pages
├── .gitignore
├── .gitattributes
└── README.md

Se suman más adelante:
├── api/                     ← etapa 3: servidor en Python
└── data/                    ← etapa 3: estructura de la base de datos
```

## Convenciones

- **Idioma:** código en inglés; documentación y comentarios en español; la landing habla con voseo.
- **Ramas:** `main` es lo publicado. Cada tarea va en su propia rama (`feat/`, `fix/`, `docs/`, `chore/`) y se une con un Pull Request. Detalle en [`flujo-git.md`](flujo-git.md).
- **Commits:** Conventional Commits. Ej.: `feat: validate email format`.
- **Versiones:** SemVer. Cada etapa cerrada es una versión: `v0.1.0` = etapa 1.
- **Secretos:** nunca en el repositorio. `.env` está en `.gitignore` desde el día 1.

## Fuera de la etapa 1, a propósito

- Guardar registros y mandar mail de confirmación → etapa 2.
- Analítica de visitas → cuando haya visitas reales.
- Texto legal de privacidad → antes de difundir la página.
- Quitar la etiqueta `noindex` (hoy pide a los buscadores que no muestren la página) → antes de difundir.
- Dominio propio → cuando se valide la marca.

## Decisiones registradas

| ADR | Decisión |
|---|---|
| [001](decisiones/ADR-001-github-pages.md) | GitHub Pages como hosting de las etapas 1 y 2 |
| [002](decisiones/ADR-002-html-css-js-sin-build.md) | HTML, CSS y JS sin herramienta de construcción |
| [003](decisiones/ADR-003-contrato-y-adaptador.md) | Contrato de datos y adaptador de envío |
| [004](decisiones/ADR-004-organizacion-y-monorepo.md) | Organización `vixel-media` y repositorio público único |
| [005](decisiones/ADR-005-convenciones.md) | Idioma, ramas, commits y versiones |
| [006](decisiones/ADR-006-diseno-y-temas.md) | Tokens de diseño, modo claro/oscuro y fuentes locales |
| [007](decisiones/ADR-007-sin-persistencia-ni-analitica.md) | Etapa 1 sin guardar datos ni analítica; UTM en el registro |
| [008](decisiones/ADR-008-efectos-visuales.md) | Efectos visuales como mejora progresiva |
| [009](decisiones/ADR-009-resplandor-de-pixeles.md) | Resplandor de pixeles detrás del objeto |
