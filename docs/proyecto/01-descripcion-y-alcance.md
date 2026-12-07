# Proyecto: Transformación digital del entorno operativo

**Documento:** Descripción y alcance del proyecto\
**Versión:** 1.1 (7/12/2026)\
**Estado:** Borrador para validación. Se confirma al cerrar la [Etapa 0](../plan-etapa-0.md).

> Cómo se relaciona con el resto de la documentación: este documento dice **qué** se construye y **para qué**. El [02 · Etapas de desarrollo](02-etapas-de-desarrollo.md) dice **en qué orden**. La [arquitectura](../ARQUITECTURA.md) dice **cómo**, y las [decisiones (ADR)](../decisiones/README.md) dicen **por qué**. Los cambios de la versión 1.1 están al final.

## 1. Resumen ejecutivo

El proyecto tiene como objetivo modernizar y centralizar el entorno tecnológico de la empresa mediante una plataforma digital propia que integre:

- Un sitio web institucional desarrollado en HTML, CSS y JavaScript.
- Una aplicación web privada para la gestión operativa interna.
- Una base de datos centralizada para reemplazar progresivamente planillas y registros dispersos.
- Capacidades de consulta y análisis de información para apoyar la toma de decisiones.

La solución se implementará de manera incremental, priorizando servicios administrados para reducir la carga de mantenimiento de infraestructura y permitir que el esfuerzo se concentre en el desarrollo de las funcionalidades del negocio.

## 2. Contexto y situación actual

La empresa es una consultora de análisis y ciencia de datos. Su operación comenzó utilizando herramientas disponibles en ese momento y actualmente presenta oportunidades de mejora:

- El sitio institucional está montado en WordPress.
- Existe un nuevo sitio desarrollado en código, publicado mediante GitHub Pages en `vixel-media.github.io/platform/` desde el repositorio `vixel-media/platform` (organización de GitHub `vixel-media`).
- La empresa dispone de un dominio y un servicio de hosting contratado.
- Parte de la información operativa se mantiene manualmente o en archivos Excel independientes.
- No existe todavía una plataforma centralizada que permita consultar la información operativa y obtener indicadores desde un único lugar.

El proyecto busca aprovechar el sitio nuevo y establecer una base tecnológica que pueda crecer junto con la empresa.

**Estado del sitio nuevo (7/12/2026):**
- Es la home de una página de Vixel Media, con modo claro y oscuro y efectos visuales pixelados.
- Tiene un formulario para pedir una sesión de claridad, que todavía no guarda datos.
- Está escrito sin herramientas de construcción ([ADR-002](../decisiones/ADR-002-html-css-js-sin-build.md)).

## 3. Objetivos

### 3.1 Objetivo general

Construir una plataforma digital propia, segura y escalable que centralice la información operativa de la empresa y habilite su gestión y análisis desde una aplicación web privada.

### 3.2 Objetivos específicos

1. Publicar el nuevo sitio institucional bajo el dominio actual, reduciendo la dependencia de WordPress.
2. Diseñar e implementar una base de datos relacional centralizada.
3. Migrar de forma controlada la información relevante actualmente distribuida en planillas.
4. Desarrollar una aplicación privada con autenticación y acceso para el titular y colaboradores autorizados.
5. Incorporar funcionalidades para consultar y mantener información de clientes, proyectos, facturación, gastos y horas de trabajo.
6. Preparar la arquitectura para incorporar procesos de automatización y analítica con SQL y Python.
7. Establecer prácticas básicas de seguridad, copias de respaldo y mantenimiento.

## 4. Usuarios y alcance funcional

### Usuarios previstos

La primera versión estará destinada al uso interno de la empresa:

- **Titular o administrador:** acceso completo y administración de usuarios.
- **Colaboradores autorizados:** acceso según los permisos que se definan para cada módulo.

El acceso de clientes externos no forma parte del alcance inicial.

### Módulos funcionales previstos

| Módulo | Alcance inicial |
|---|---|
| Clientes | Alta, consulta, edición y estado de clientes. |
| Proyectos | Registro de proyectos, asociación con clientes, fechas y estado. |
| Facturación y gastos | Registro y consulta de ingresos, facturas y gastos operativos. |
| Horas de trabajo | Registro de horas por colaborador y proyecto. |
| Usuarios y permisos | Autenticación y control de acceso para titular y colaboradores. |
| Panel de gestión | Indicadores básicos construidos a partir de la información registrada. |
| Consultas del sitio *(v1.1)* | Pedidos de sesión de claridad que llegan desde el formulario del sitio. Pueden convertirse en clientes. A confirmar en la Etapa 0. |

El detalle de campos, reglas de negocio, estados y permisos se definirá durante el relevamiento funcional antes de implementar cada módulo.

## 5. Arquitectura tecnológica propuesta

La arquitectura inicial prioriza componentes administrados y tecnologías ampliamente adoptadas.

| Componente | Tecnología propuesta | Responsabilidad |
|---|---|---|
| Sitio institucional | HTML, CSS y JavaScript existentes | Presencia pública de la empresa. |
| Repositorio y control de versiones | GitHub | Código fuente, historial y flujo de publicación. |
| Hosting del sitio | Cloudflare Workers con archivos estáticos (Static Assets) *(v1.1)* | Publicación del sitio estático y conexión con el dominio. |
| DNS y protección de tráfico | Cloudflare | Administración DNS y configuración de HTTPS. |
| Base de datos | PostgreSQL administrado mediante Supabase | Almacenamiento central de la información operativa. |
| Autenticación | Supabase Auth | Inicio de sesión y gestión de identidades. |
| Acceso a datos | APIs y políticas de Row Level Security (RLS) de Supabase | Exposición controlada de datos según permisos. |
| Procesamiento | Python y SQL | Importaciones, validaciones, transformaciones y análisis. |
| Aplicación privada | Aplicación web a desarrollar (tecnología a definir antes de la Etapa 3) | Interfaz para gestionar y consultar la información. |

**Por qué Workers y no Pages (v1.1):** Cloudflare indica que Pages sigue funcionando, pero que las novedades se concentran en Workers, y recomienda Workers para proyectos nuevos ([guía de buenas prácticas de Cloudflare](https://developers.cloudflare.com/workers/best-practices/workers-best-practices/#use-workers-static-assets-for-new-projects)). Para un sitio estático la configuración es casi igual. Si en la Etapa 1 conviniera Pages, el cambio es menor. Detalle en el [ADR-010](../decisiones/ADR-010-cloudflare-y-dominio.md).

### Esquema lógico

```text
Dominio de la empresa (DNS en Cloudflare)
        |
        +--------------------------+
        |                          |
 Sitio institucional         Aplicación privada
 Cloudflare (Workers,        app.dominio.com
 archivos estáticos)               |
        |                    Autenticación (Supabase Auth)
 Formulario de consultas           |
        |                    APIs / acceso seguro (RLS)
        +------------------------->|
                                   |
                         PostgreSQL (Supabase)
                                   |
                         Python / SQL / ETL
                                   |
                         Indicadores y reportes
```

Los subdominios son una propuesta de organización, no una condición técnica obligatoria. Por ejemplo:

- `www.dominio.com`: sitio institucional.
- `app.dominio.com`: aplicación privada.

La configuración definitiva dependerá del proveedor y de la estructura del sitio existente.

## 6. Alcance del proyecto

### Incluido en la primera versión

- Publicación del nuevo sitio institucional en el dominio actual.
- Configuración de DNS y HTTPS.
- Creación del proyecto de base de datos PostgreSQL.
- Diseño del modelo de datos inicial.
- Definición de usuarios y permisos básicos.
- Importación inicial de datos desde Excel o CSV, luego de su revisión y normalización.
- Desarrollo de módulos internos de clientes, proyectos, facturación y gastos, y horas de trabajo.
- Panel inicial con indicadores operativos.
- Documentación técnica y funcional básica.
- Configuración y prueba de copias de seguridad y recuperación.

### Fuera del alcance inicial

Para mantener una primera entrega controlada, se excluyen inicialmente:

- Portal de autoservicio para clientes.
- Aplicación móvil nativa.
- Integración automática con bancos, plataformas de pago o sistemas contables.
- Facturación electrónica y emisión fiscal.
- Data Warehouse independiente.
- Plataforma avanzada de Business Intelligence.
- Modelos predictivos o de machine learning en producción.
- Infraestructura propia en servidores físicos o administración de un VPS.
- Migración de toda la historia documental si no es necesaria para la operación inicial.

Estas capacidades podrán evaluarse en etapas posteriores.

## 7. Principios de diseño

1. **Implementación incremental:** entregar funcionalidades pequeñas y utilizables antes de ampliar el sistema.
2. **Fuente única de información:** evitar duplicaciones y definir responsables para cada dato.
3. **Seguridad desde el diseño:** aplicar mínimo privilegio, autenticación, autorización y protección de secretos.
4. **Separación de responsabilidades:** mantener diferenciados el sitio público, la aplicación privada, la base de datos y los procesos analíticos.
5. **Portabilidad:** utilizar tecnologías y formatos que reduzcan dependencias innecesarias de un proveedor.
6. **Trazabilidad:** registrar cambios relevantes y conservar historial cuando las reglas de negocio lo requieran.
7. **Respaldo y recuperación:** definir objetivos de recuperación y probar periódicamente los backups.

## 8. Requisitos no funcionales

- Acceso a la aplicación mediante HTTPS.
- Credenciales y claves secretas fuera del código fuente y del repositorio. En Supabase, el navegador solo usa la **clave publicable** (`sb_publishable_...`); la **clave secreta** (`sb_secret_...`) solo se usa en scripts y servidores propios. *(v1.1: reemplazan a las claves `anon` y `service_role`, que Supabase está retirando.)*
- Políticas RLS y permisos revisados antes de habilitar acceso a datos.
- Separación entre ambientes de desarrollo y producción cuando la aplicación comience a manejar información real.
- Copias de seguridad periódicas y procedimiento documentado de restauración.
- Validación de datos tanto en la interfaz como en la capa de servidor o base de datos.
- Registro de errores y eventos relevantes.
- Diseño adaptable a escritorio y dispositivos móviles.
- Consideración de la normativa aplicable sobre protección de datos personales y confidencialidad de información de clientes. *(v1.1: en Argentina rige la Ley 25.326. En el Congreso hay un proyecto para reemplazarla (expediente 3397-D-2026), que todavía no genera obligaciones. Revisar el estado al llegar a la Etapa 2 y consultar a un profesional antes de guardar datos reales.)*

## 9. Entregables principales

1. Sitio institucional publicado bajo el dominio de la empresa.
2. Repositorio de código organizado y documentado.
3. Base de datos PostgreSQL con esquema inicial.
4. Aplicación privada con autenticación.
5. Módulos de gestión acordados.
6. Proceso documentado de importación de datos.
7. Panel inicial de indicadores.
8. Documentación de arquitectura, operación, seguridad y backups.

## 10. Criterios generales de aceptación

El proyecto podrá considerarse implementado en su primera versión cuando:

- El sitio institucional esté disponible mediante el dominio y HTTPS.
- Los usuarios autorizados puedan iniciar y cerrar sesión.
- Los permisos impidan que usuarios no autorizados accedan a información restringida.
- Los módulos acordados permitan crear, consultar, modificar y, cuando corresponda, desactivar registros.
- Los datos migrados hayan sido conciliados con sus fuentes.
- Los indicadores iniciales coincidan con consultas de control sobre la base de datos.
- Exista un procedimiento probado de respaldo y restauración.
- La documentación permita comprender y mantener la solución.

## 11. Riesgos y consideraciones

| Riesgo | Mitigación propuesta |
|---|---|
| Datos inconsistentes en Excel | Relevar, limpiar y validar antes de importar. |
| Alcance demasiado amplio | Priorizar módulos y definir entregas pequeñas. |
| Exposición de información sensible | RLS, mínimo privilegio, gestión segura de secretos y revisión de permisos. Repositorio privado antes de guardar código de la aplicación *(v1.1, [ADR-012](../decisiones/ADR-012-seguridad-y-datos.md))*. |
| Dependencia de un proveedor | Mantener PostgreSQL y exportaciones periódicas de datos. |
| Costos cloud inesperados | Revisar límites, uso, alertas y precios antes de habilitar servicios. |
| Pérdida de información | Backups y pruebas de restauración. *(v1.1: el plan gratis de Supabase no incluye backups automáticos; ver [ADR-011](../decisiones/ADR-011-supabase.md).)* |
| Complejidad de mantenimiento | Preferir servicios administrados y documentar la operación. |
| Corte del correo al mover el DNS *(v1.1)* | Inventariar todos los registros DNS (sobre todo MX, SPF y DKIM) antes de mover los servidores de nombres a Cloudflare. |

## 12. Supuestos y decisiones pendientes

Este documento parte de los siguientes supuestos:

- El sitio nuevo está desarrollado con HTML, CSS y JavaScript.
- La aplicación será utilizada inicialmente por el titular y algunos colaboradores.
- Los primeros dominios de información serán clientes, proyectos, facturación y gastos, y horas de trabajo.
- La primera versión será un sistema de gestión interno con indicadores básicos.
- Se priorizará una arquitectura administrada basada en Cloudflare y Supabase.

Antes de comenzar la implementación deberán confirmarse:

- El proveedor actual del dominio y el hosting contratado.
- La estructura y dependencias del sitio web existente.
- El volumen, formato y calidad de los archivos Excel.
- Los roles concretos de los colaboradores.
- Los campos y reglas de negocio de cada módulo.
- Los requisitos de conservación, privacidad y acceso a la información.
- El presupuesto mensual disponible para servicios cloud.
- *(v1.1)* Qué pasa con el formulario del sitio al publicarlo: si se oculta hasta tener base de datos o si se conecta antes.
- *(v1.1)* Si el repositorio pasa a ser privado (recomendado antes de la Etapa 2).
- *(v1.1)* El plan de Supabase para producción (gratis con backups propios, o Pro con backups diarios).
- *(v1.1)* La tecnología de la aplicación privada (se decide antes de la Etapa 3).

La lista completa, con opciones y recomendación, está en la [arquitectura](../ARQUITECTURA.md#decisiones-pendientes).

## 13. Evolución futura

Una vez estabilizada la plataforma inicial, se podrán evaluar:

- Backend propio con FastAPI.
- Procesos ETL/ELT programados.
- Data Warehouse separado del sistema operacional.
- Metabase, Power BI u otra herramienta de BI.
- Integraciones con herramientas comerciales, contables y de productividad.
- Portal de clientes.
- Automatizaciones y modelos analíticos avanzados.

La evolución deberá responder a necesidades reales de volumen, seguridad, rendimiento o funcionalidad, y no a incorporar tecnología por anticipado.

---

## Cambios de la versión 1.1 (7/12/2026)

| Sección | Cambio | Motivo |
|---|---|---|
| Encabezado | Se agregó cómo se relaciona con el resto de la documentación. | Ubicar el documento dentro del repositorio. |
| 2 | Se agregaron la dirección y el repositorio del sitio nuevo, y su estado actual. | Ubicar el sitio nuevo con precisión. |
| 4 | Se agregó el módulo "Consultas del sitio" (a confirmar). | El sitio ya tiene un formulario cuyo destino natural es la base de datos. |
| 5 | Hosting: Cloudflare Workers con archivos estáticos en lugar de Cloudflare Pages. | Cloudflare recomienda Workers para proyectos nuevos ([ADR-010](../decisiones/ADR-010-cloudflare-y-dominio.md)). |
| 5 | Se agregó el formulario al esquema lógico. | Mismo motivo que en la sección 4. |
| 8 | Claves publicable y secreta en lugar de `anon` y `service_role`. | Supabase está retirando las claves anteriores ([guía de Supabase](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys)). |
| 8 | Se nombró la ley vigente y el proyecto de reemplazo. | Dejar explícito qué norma revisar. |
| 11 | Se sumó el riesgo de corte de correo y se ampliaron dos mitigaciones. | Lo pide la Etapa 1 y lo condiciona el plan gratis de Supabase. |
| 12 | Se agregaron cuatro decisiones pendientes. | Surgieron al adaptar el plan al repositorio existente. |
