# Arquitectura de `platform`

Actualizada: 7/12/2026 · Etapa actual: **0 · Relevamiento y preparación** (con el código del sitio avanzado)

Este documento describe **cómo** está pensada la plataforma de Vixel Media y cómo encajan sus partes. Hay otros tres documentos que lo acompañan:
- **Qué** se construye y para qué: [01 · Descripción y alcance](proyecto/01-descripcion-y-alcance.md).
- **En qué orden**: [02 · Etapas de desarrollo](proyecto/02-etapas-de-desarrollo.md).
- **Por qué** se tomó cada decisión: el [registro de decisiones (ADR)](decisiones/README.md).

## Principio

Construimos poco por vez, pero dejamos **costuras** en los lugares donde ya sabemos que algo va a cambiar. Así cada etapa se conecta sin reescribir la anterior.

Regla para decidir: **lo que cuesta mucho cambiar se piensa ahora; lo que es fácil de cambiar se cambia cuando haga falta.**

| Cuesta mucho cambiar (se piensa ahora) | Es fácil de cambiar (se decide cuando haga falta) |
|---|---|
| El modelo de datos: tablas, claves e identificadores | Textos, diseño y efectos del sitio |
| Quién puede ver y modificar cada dato (permisos y RLS) | Dónde se aloja una página estática |
| Qué datos personales se guardan y con qué permiso | Los indicadores del panel (son consultas SQL) |
| El dominio, el DNS y el correo | La herramienta de BI que se use después |
| La estructura del repositorio y su visibilidad | |

Los principios del proyecto (incremental, fuente única de información, seguridad desde el diseño, separación de responsabilidades, portabilidad, trazabilidad y respaldo) están en la [sección 7 del documento 01](proyecto/01-descripcion-y-alcance.md#7-principios-de-diseño).

## Vista general

```text
                      Dominio de Vixel Media
                      (DNS en Cloudflare)
                               |
          +--------------------+--------------------+
          |                                         |
   www.dominio                               app.dominio
   Sitio institucional  (web/)               Aplicación privada (app/)
   Cloudflare Workers, archivos estáticos    Etapa 3 · tecnología a definir
          |                                         |
   Formulario de consultas                   Supabase Auth (inicio de sesión)
   (clave publicable, solo puede insertar)          |
          |                                         |
          +-------------------+---------------------+
                              v
                 PostgreSQL en Supabase (supabase/)
                 Permisos con Row Level Security (RLS)
                              ^
                              |  clave secreta, solo fuera del navegador
                 Python y SQL (etl/): importar Excel, validar,
                 transformar y calcular indicadores
```

| Componente | Carpeta | Tecnología | Etapa | Decisión |
|---|---|---|---|---|
| Sitio institucional | `web/` | HTML, CSS y JavaScript sin build | 1 | [ADR-002](decisiones/ADR-002-html-css-js-sin-build.md) |
| Hosting del sitio y DNS | `wrangler.jsonc` (Etapa 1) | Cloudflare Workers con archivos estáticos | 1 | [ADR-010](decisiones/ADR-010-cloudflare-y-dominio.md) *(propuesta)* |
| Base de datos y autenticación | `supabase/` (Etapa 2) | PostgreSQL y Auth en Supabase | 2 | [ADR-011](decisiones/ADR-011-supabase.md) *(propuesta)* |
| Procesamiento de datos | `etl/` (Etapa 2) | Python (pandas) y SQL | 2 y 4 | [ADR-011](decisiones/ADR-011-supabase.md) *(propuesta)* |
| Aplicación privada | `app/` (Etapa 3) | A definir antes de la Etapa 3 | 3 | Pendiente |
| Seguridad y manejo de datos | todo el repositorio | RLS, secretos fuera del código, datos reales fuera de Git | todas | [ADR-012](decisiones/ADR-012-seguridad-y-datos.md) *(propuesta)* |

"Propuesta" significa que la decisión está escrita y razonada, pero se confirma al cerrar la Etapa 0.

## Etapas

Se avanza de etapa cuando se cumple su criterio de salida, no por calendario.

| Etapa | Resultado | Versión | Estado | Plan |
|---|---|---|---|---|
| 0 · Relevamiento y preparación | Alcance validado | — | **En curso** | [plan-etapa-0.md](plan-etapa-0.md) |
| 1 · Publicación del sitio | Sitio en el dominio con HTTPS | `v0.1.0` | Código del sitio avanzado | [plan-etapa-1.md](plan-etapa-1.md) |
| 2 · Base de datos | Datos centralizados y respaldados | `v0.2.0` | Pendiente | — |
| 3 · Aplicación privada | Sistema interno con permisos | `v0.3.0` | Pendiente | — |
| 4 · Analítica inicial | Panel de gestión | `v0.4.0` | Pendiente | — |
| 5 · Estabilización | Plataforma mantenible | `v1.0.0` | Pendiente | — |

La Etapa 1 y la Etapa 2 pueden avanzar en paralelo después de la Etapa 0. El detalle de cada etapa, con actividades y criterios de salida, está en el [documento 02](proyecto/02-etapas-de-desarrollo.md). Ese documento también explica cómo encaja la hoja de ruta anterior (Vitrina, Captura, Producto mínimo y Plataforma) en esta.

## Estructura del repositorio

Es un solo repositorio para todo (*monorepo*, [ADR-004](decisiones/ADR-004-organizacion-y-monorepo.md)). Cada carpeta aparece cuando su etapa la necesita:

```text
platform/
├── web/                     ← sitio institucional (lo que se publica)
│   ├── index.html
│   ├── css/                 ← tokens.css, base.css, layout.css, effects.css
│   ├── js/
│   │   ├── theme.js         ← modo claro/oscuro
│   │   ├── motion.js        ← animaciones encendidas o en pausa
│   │   ├── contract.js      ← contrato del registro del formulario
│   │   ├── form.js
│   │   ├── submit/          ← "enchufe" + adaptadores de envío
│   │   └── fx/              ← efectos visuales
│   ├── fonts/
│   └── img/
├── docs/
│   ├── proyecto/            ← 01 descripción y alcance · 02 etapas
│   ├── ARQUITECTURA.md      ← este documento
│   ├── plan-etapa-0.md
│   ├── plan-etapa-1.md
│   ├── contrato-registro.md
│   ├── flujo-git.md
│   └── decisiones/          ← ADR: una nota corta por decisión
├── .github/workflows/       ← publicación en GitHub Pages (se borra al final de la Etapa 1)
├── .gitignore               ← incluye datos/, planillas y backups: nunca al repositorio
├── .gitattributes
└── README.md

Se suman más adelante:
├── wrangler.jsonc           ← Etapa 1: configuración del sitio en Cloudflare
├── supabase/                ← Etapa 2: config.toml, migrations/ (esquema como código), seed.sql
├── etl/                     ← Etapa 2: scripts de Python para importar y validar datos
├── app/                     ← Etapa 3: aplicación privada
└── datos/                   ← solo en tu compu: planillas y exportaciones reales (ignorada por Git)
```

## Costuras

Las cinco primeras ya están en el código; las demás se construyen en las etapas 2 y 3.

1. **Contrato de datos** (`web/js/contract.js` y [`contrato-registro.md`](contrato-registro.md)). Es la lista fija de campos del formulario y sus reglas. En la Etapa 2 se convierte en la tabla de consultas.
2. **Adaptador de envío** (`web/js/submit/`). El formulario llama a `submitRegistration(record)` y el archivo `submit/index.js` decide qué adaptador responde. Hoy es el local (consola); en la Etapa 2 se suma uno que inserta en Supabase. Cambiar de destino es cambiar una línea ([ADR-003](decisiones/ADR-003-contrato-y-adaptador.md)).
3. **Tokens de diseño** (`web/css/tokens.css`). Cada valor de la marca se escribe una vez. La aplicación privada puede reutilizarlos.
4. **Rutas relativas.** El sitio funciona igual en `vixel-media.github.io/platform/` que en el dominio.
5. **Efectos declarativos** (`web/js/fx/` y `web/css/effects.css`). Cada efecto se activa con un atributo `data-*`, respeta la preferencia de movimiento y nunca tapa los objetos ([ADR-008](decisiones/ADR-008-efectos-visuales.md) y [ADR-009](decisiones/ADR-009-resplandor-de-pixeles.md)).
6. **Esquema como código** (`supabase/migrations/`, Etapa 2). Cada cambio en la base es un archivo SQL versionado que pasa por Pull Request. Así la base de producción se puede reconstruir desde el repositorio.
7. **Permisos en la base** (RLS, Etapa 2). Quién ve qué se define en PostgreSQL, no en la interfaz. La aplicación y el formulario pueden cambiar sin abrir agujeros.
8. **Configuración por ambiente** (Etapa 2). Las direcciones y claves de cada ambiente viven en variables (`.env` local, ignorado por Git, y la configuración de Cloudflare y Supabase), nunca en el código.

## Ambientes

Un **ambiente** es una copia separada del sistema. Ej.: en "local" probás un cambio en la base sin tocar los datos reales de producción.

| Ambiente | Sitio | Base de datos | Desde |
|---|---|---|---|
| Local (tu compu) | `py -m http.server` en `web/` | Supabase local con la CLI (Docker) | Etapa 2 |
| Vista previa | URL de vista previa de Cloudflare para cada Pull Request | — | Etapa 1 |
| Producción | Dominio | Proyecto de Supabase de producción | Etapa 1 (sitio) y Etapa 2 (base) |

Un proyecto de Supabase separado para pruebas se suma cuando la aplicación maneje datos reales ([sección 8 del documento 01](proyecto/01-descripcion-y-alcance.md#8-requisitos-no-funcionales)).

## Seguridad en una mirada

El detalle está en el [ADR-012](decisiones/ADR-012-seguridad-y-datos.md).

- **Claves de Supabase:**
  - La clave **publicable** (`sb_publishable_...`) puede ir en el navegador: solo permite lo que las políticas RLS dejan.
  - La clave **secreta** (`sb_secret_...`) saltea toda la seguridad: solo se usa en scripts de `etl/` desde tu compu o en servidores, y nunca entra al repositorio.
- **RLS en todas las tablas**, desde la primera migración. Una tabla sin políticas no se usa.
- **Datos reales fuera de Git:** las planillas, exportaciones y backups van en `datos/`, que Git ignora.
- **Mínimo privilegio:** cada colaborador ve y modifica solo lo de su rol.
- **Backups probados:** un backup que nunca se restauró no cuenta.
- **Repositorio privado** antes de subir código de la aplicación o del esquema (decisión pendiente, ver abajo).

## Convenciones

- **Idioma:** código en inglés; documentación y comentarios en español; el sitio habla con voseo.
- **Ramas:** `main` es lo publicado. Cada tarea va en su propia rama y entra por Pull Request. Detalle en [`flujo-git.md`](flujo-git.md).
- **Commits:** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
- **Versiones:** SemVer. Cada etapa cerrada es una versión, de `v0.1.0` (Etapa 1) a `v1.0.0` (Etapa 5).
- **Decisiones:** toda decisión que cueste cambiar después lleva un ADR. Un ADR aceptado no se reescribe: se reemplaza con uno nuevo.

## Decisiones registradas

| ADR | Decisión | Estado |
|---|---|---|
| [001](decisiones/ADR-001-github-pages.md) | GitHub Pages como hosting inicial | Aceptada; la reemplaza el 010 al publicar en el dominio |
| [002](decisiones/ADR-002-html-css-js-sin-build.md) | HTML, CSS y JS sin herramienta de construcción | Aceptada para el sitio (`web/`) |
| [003](decisiones/ADR-003-contrato-y-adaptador.md) | Contrato de datos y adaptador de envío | Aceptada |
| [004](decisiones/ADR-004-organizacion-y-monorepo.md) | Organización `vixel-media` y repositorio único | Aceptada; la visibilidad se revisa en la Etapa 0 |
| [005](decisiones/ADR-005-convenciones.md) | Idioma, ramas, commits y versiones | Aceptada |
| [006](decisiones/ADR-006-diseno-y-temas.md) | Tokens de diseño, modo claro/oscuro y fuentes locales | Aceptada |
| [007](decisiones/ADR-007-sin-persistencia-ni-analitica.md) | Sitio sin guardar datos ni analítica | Aceptada hasta publicar en el dominio |
| [008](decisiones/ADR-008-efectos-visuales.md) | Efectos visuales como mejora progresiva | Aceptada (en parte reemplazada por 009) |
| [009](decisiones/ADR-009-resplandor-de-pixeles.md) | Resplandor de pixeles detrás del objeto | Aceptada |
| [010](decisiones/ADR-010-cloudflare-y-dominio.md) | Cloudflare Workers y DNS en Cloudflare para el sitio | Propuesta |
| [011](decisiones/ADR-011-supabase.md) | Supabase para base de datos y autenticación; Python para procesar | Propuesta |
| [012](decisiones/ADR-012-seguridad-y-datos.md) | Seguridad y manejo de datos | Propuesta |

## Decisiones pendientes

Se cierran en la Etapa 0, salvo la de la aplicación, que se cierra antes de la Etapa 3.

| # | Decisión | Opciones | Recomendación | Cuándo |
|---|---|---|---|---|
| D1 | Qué hace el formulario del sitio al publicarlo en el dominio | a) Ocultarlo y mostrar un contacto directo hasta la Etapa 2 · b) Conectarlo a Supabase antes (adelanta parte de la Etapa 2) · c) No publicar hasta tenerlo conectado | **a**: publica antes y no pierde consultas | Etapa 0 |
| D2 | Visibilidad del repositorio | a) Público · b) Privado desde que el sitio salga de GitHub Pages | **b**: el esquema, las políticas y la app son internos ([ADR-012](decisiones/ADR-012-seguridad-y-datos.md)) | Etapa 0 |
| D3 | Plan de Supabase para producción | a) Gratis con backups propios probados · b) Pro, con backups diarios y sin pausas | Desarrollar en gratis; **b** antes de cargar datos reales, si el presupuesto lo permite ([ADR-011](decisiones/ADR-011-supabase.md)) | Etapa 0 (presupuesto) |
| D4 | Dirección principal del sitio | `www.dominio` con el dominio sin `www` redirigiendo, o al revés | Definir con el inventario de DNS | Etapa 0 |
| D5 | Tecnología de la aplicación privada | A evaluar según los módulos y el modelo de datos | — | Antes de la Etapa 3 |

## Fuera de alcance de la primera versión

Están listados en la [sección 6 del documento 01](proyecto/01-descripcion-y-alcance.md#6-alcance-del-proyecto). Entre ellos: portal de clientes, app móvil, integraciones bancarias o contables, facturación electrónica, Data Warehouse, BI avanzado, modelos predictivos en producción y servidores propios.
