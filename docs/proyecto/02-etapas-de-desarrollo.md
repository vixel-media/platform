# Proyecto: Transformación digital del entorno operativo

**Documento:** Etapas de desarrollo y hoja de ruta\
**Versión:** 1.1 (7/12/2026)\
**Estado:** Plan inicial sujeto a relevamiento

> Cada etapa tiene, o va a tener, un plan detallado con tareas en `docs/plan-etapa-N.md`. Hoy existen el de la [Etapa 0](../plan-etapa-0.md) y el de la [Etapa 1](../plan-etapa-1.md). Los cambios de la versión 1.1 están al final.

## 1. Estrategia de implementación

El desarrollo se organizará en etapas secuenciales con entregables verificables. Se priorizará poner en funcionamiento primero la presencia web y luego construir la plataforma interna sobre una base de datos confiable.

Las duraciones son orientativas. El calendario definitivo dependerá de la disponibilidad, la complejidad del sitio existente, el estado de los datos y el tiempo dedicado al proyecto.

### Punto de partida (7/12/2026)

Antes de este plan ya se avanzó en el código del sitio:
- la home de Vixel Media, con modo claro y oscuro y efectos visuales;
- un formulario de consultas que valida los datos pero todavía no los guarda;
- la documentación de arquitectura y las decisiones ADR-001 a ADR-009.

Todo eso entró a GitHub con el primer Pull Request (7/12/2026) y está publicado en `vixel-media.github.io/platform/`.

Esta hoja de ruta **reemplaza** a la que se había planteado al empezar el repositorio. Las equivalencias:

| Hoja de ruta anterior (4/12) | Dónde quedó en este plan |
|---|---|
| 1 · Vitrina (landing en GitHub Pages) | Hecha en código. Se completa y se publica en el dominio en la **Etapa 1**. |
| 2 · Captura (formulario a Google Sheets o a un hosting) | Se descarta Sheets. El formulario guarda en la base de datos (**Etapa 2**). |
| 3 · Producto mínimo (servidor propio en Python + base) | Lo reemplaza **Supabase** (Etapas 2 y 3). Python queda para procesar datos. FastAPI pasa a evolución futura. |
| 4 · Plataforma (cuentas, permisos, ambientes, seguridad) | Repartida en las **Etapas 3 y 5**. |

## 2. Hoja de ruta resumida

| Etapa | Objetivo | Resultado | Versión al cerrar |
|---|---|---|---|
| 0\. Relevamiento y preparación | Confirmar necesidades, recursos y decisiones | Alcance validado | — |
| 1\. Publicación del sitio | Migrar el sitio nuevo al dominio | Sitio institucional operativo | `v0.1.0` |
| 2\. Base de datos | Diseñar y desplegar PostgreSQL | Datos centralizados | `v0.2.0` |
| 3\. Aplicación privada | Implementar autenticación y módulos de gestión | Sistema interno funcional | `v0.3.0` |
| 4\. Analítica inicial | Construir indicadores y automatizar cargas | Panel de gestión | `v0.4.0` |
| 5\. Estabilización | Probar, documentar y preparar evolución | Plataforma mantenible | `v1.0.0` |

Las versiones siguen la convención SemVer del [ADR-005](../decisiones/ADR-005-convenciones.md). `v1.0.0` marca la primera versión estable.

---

## Etapa 0. Relevamiento y preparación

**Objetivo:** reducir incertidumbres antes de contratar servicios o modificar la infraestructura actual.

**Plan detallado:** [plan-etapa-0.md](../plan-etapa-0.md).

### Actividades

- *(v1.1)* Subir el código existente al repositorio con el primer Pull Request. **Hecho el 7/12/2026.**
- Inventariar dominio, hosting, WordPress y configuración DNS actuales, incluido el correo (registros MX, SPF y DKIM).
- Revisar el repositorio del sitio nuevo y su estructura.
- Identificar dependencias, recursos externos, formularios y funcionalidades.
- Relevar los archivos Excel y otras fuentes operativas.
- Identificar duplicados, inconsistencias y datos faltantes.
- Definir los usuarios, roles y permisos iniciales.
- Priorizar funcionalidades para la primera versión.
- Estimar costos de los servicios seleccionados.
- *(v1.1)* Cerrar las decisiones pendientes de la [arquitectura](../ARQUITECTURA.md#decisiones-pendientes) y pasar los ADR-010 a 012 de "Propuesta" a "Aceptada".

### Entregables

- Inventario de infraestructura y accesos.
- Inventario de fuentes de datos.
- Lista priorizada de funcionalidades.
- Modelo preliminar de entidades y relaciones.
- Estimación inicial de costos y calendario.

### Criterio de salida

El alcance de la primera versión, los datos a migrar y las tecnologías iniciales están confirmados.

---

## Etapa 1. Publicación del sitio institucional

**Objetivo:** publicar el nuevo sitio web bajo el dominio actual, conservando el código existente.

**Plan detallado:** [plan-etapa-1.md](../plan-etapa-1.md).

### Actividades

1. Revisar que el sitio funcione correctamente fuera del entorno local.
2. Confirmar que es un sitio estático compatible con Cloudflare. *(v1.1: lo es; se publica la carpeta `web/` tal cual, sin proceso de build, según el [ADR-002](../decisiones/ADR-002-html-css-js-sin-build.md).)*
3. Conectar el repositorio de GitHub con Cloudflare (Workers con archivos estáticos y Workers Builds). *(v1.1)*
4. ~~Configurar el proceso de build, si corresponde.~~ *(v1.1: no corresponde.)*
5. Configurar el dominio y los registros DNS. *(v1.1: los servidores de nombres pasan a Cloudflare, copiando antes todos los registros del inventario.)*
6. Habilitar HTTPS y verificar certificados.
7. Probar navegación, formularios, enlaces, imágenes y visualización móvil.
8. Definir una estrategia de reversión temporal al sitio anterior.
9. Publicar y verificar el sitio en producción.
10. *(v1.1)* Antes de publicar: decidir qué hace el formulario, escribir el texto de privacidad y quitar la etiqueta `noindex` ([ADR-007](../decisiones/ADR-007-sin-persistencia-ni-analitica.md)).
11. *(v1.1)* Redirigir las direcciones viejas de WordPress que tengan visitas o enlaces hacia el sitio nuevo.
12. *(v1.1)* Cuando el dominio funcione estable, desactivar GitHub Pages y borrar su workflow.

### Entregables

- Sitio publicado en el dominio.
- Repositorio conectado al flujo de despliegue.
- DNS y HTTPS configurados.
- Registro de configuración y procedimiento de publicación.

### Criterio de salida

El sitio es accesible desde el dominio, funciona en los principales navegadores y no presenta errores críticos.

### Consideraciones

- No cancelar el hosting actual hasta verificar si aloja correo electrónico, DNS u otros servicios además de WordPress.
- Realizar una copia de seguridad del sitio y de su base de datos WordPress antes de modificar o cancelar servicios.
- Si existen direcciones de correo bajo el dominio, conservar los registros MX y demás registros relacionados.

---

## Etapa 2. Diseño e implementación de la base de datos

**Objetivo:** establecer una fuente central y consistente para la información de la empresa.

### Actividades

1. Crear un proyecto en Supabase. *(v1.1: elegir plan según el [ADR-011](../decisiones/ADR-011-supabase.md).)*
2. Configurar PostgreSQL y los ambientes necesarios. *(v1.1: una base local con la CLI de Supabase para desarrollar y un proyecto de producción.)*
3. Definir entidades, atributos, claves primarias y relaciones.
4. Diseñar el esquema inicial para:
   - Clientes.
   - Proyectos.
   - Facturas e ingresos.
   - Gastos.
   - Colaboradores.
   - Registro de horas.
   - *(v1.1)* Consultas del sitio (sale del [contrato del registro](../contrato-registro.md)).
5. Definir tipos de datos, restricciones, estados y reglas de integridad.
6. Establecer políticas de acceso y Row Level Security (RLS).
7. Preparar scripts de creación y cambios de esquema. *(v1.1: como migraciones de la CLI de Supabase en `supabase/migrations/`.)*
8. Limpiar y normalizar los archivos Excel.
9. Desarrollar un proceso de importación con Python y pandas. *(v1.1: en `etl/`.)*
10. Conciliar los registros importados con los archivos originales.
11. Configurar backups y probar una restauración.
12. *(v1.1)* Conectar el formulario del sitio a la tabla de consultas con un adaptador nuevo ([ADR-003](../decisiones/ADR-003-contrato-y-adaptador.md)).

### Entregables

- Diagrama entidad-relación.
- Esquema PostgreSQL implementado.
- Scripts SQL versionados.
- Proceso de importación documentado.
- Datos iniciales migrados y validados.
- Políticas de acceso y respaldo configuradas.

### Criterio de salida

La información prioritaria está centralizada, las relaciones son consistentes y existe un procedimiento probado para respaldar y recuperar los datos.

### Consideraciones

- No importar planillas sin revisar previamente su estructura y calidad.
- Definir identificadores estables para evitar duplicados.
- Separar datos maestros de movimientos transaccionales.
- No utilizar credenciales administrativas desde el frontend.
- *(v1.1)* Las planillas y exportaciones con datos reales nunca van al repositorio: se trabajan en la carpeta local `datos/`, que Git ignora.
- *(v1.1)* El plan gratis de Supabase no incluye backups automáticos y pausa los proyectos inactivos. Antes de cargar datos reales hay que pasar a Pro o tener backups propios probados.

---

## Etapa 3. Desarrollo de la aplicación privada

**Objetivo:** ofrecer una interfaz web para gestionar la información centralizada.

### Actividades

1. Definir la estructura de navegación y el diseño de la aplicación.
2. *(v1.1)* Decidir la tecnología de la aplicación y registrarla en un ADR.
3. Crear la aplicación privada, por ejemplo en `app.dominio.com`.
4. Implementar inicio y cierre de sesión mediante Supabase Auth.
5. Definir roles y permisos para titular y colaboradores.
6. Implementar los módulos funcionales en orden de prioridad:
   - Clientes.
   - Proyectos.
   - Facturación y gastos.
   - Horas de trabajo.
7. Incorporar formularios de alta y edición.
8. Implementar listados, filtros y búsquedas.
9. Incorporar validaciones y mensajes de error.
10. Probar las políticas de acceso desde distintos usuarios.
11. Desplegar una versión de prueba y luego producción.

### Entregables

- Aplicación privada publicada.
- Autenticación operativa.
- Roles y permisos definidos.
- Módulos acordados implementados.
- Pruebas funcionales y de acceso.

### Criterio de salida

Los usuarios autorizados pueden gestionar la información acordada y los permisos impiden el acceso indebido a datos.

### Consideraciones

- La interfaz no debe considerarse una barrera de seguridad: los permisos deben imponerse también en la base de datos o backend.
- La clave secreta de Supabase (`sb_secret_...`, antes `service_role`) y otros secretos nunca deben exponerse en el navegador.
- Para colaboradores, definir qué datos pueden ver y modificar antes de habilitar sus cuentas.

---

## Etapa 4. Analítica y automatización inicial

**Objetivo:** transformar la información operativa en indicadores útiles para la gestión.

### Actividades

1. Definir preguntas de negocio que el panel debe responder.
2. Acordar definiciones de métricas, filtros y períodos.
3. Crear vistas y consultas SQL para los indicadores.
4. Desarrollar un panel inicial con métricas como:
   - Clientes activos.
   - Proyectos por estado.
   - Ingresos por período.
   - Gastos por período.
   - Horas por proyecto y colaborador.
   - Rentabilidad estimada por proyecto, si los datos permiten calcularla.
   - *(v1.1)* Consultas recibidas por canal (con las etiquetas UTM del formulario).
5. Incorporar gráficos y filtros.
6. Automatizar importaciones recurrentes cuando sea conveniente.
7. Validar los resultados contra registros y cálculos de control.

### Entregables

- Definiciones documentadas de indicadores.
- Consultas SQL o vistas analíticas.
- Panel de gestión inicial.
- Scripts de automatización priorizados.
- Pruebas de conciliación de métricas.

### Criterio de salida

Los indicadores acordados pueden consultarse desde la aplicación y sus resultados son reproducibles y verificables.

### Consideraciones

- Comenzar con SQL sobre PostgreSQL; no crear un Data Warehouse separado sin una necesidad concreta.
- Distinguir métricas operativas de métricas financieras.
- Documentar las reglas de cálculo para evitar distintas interpretaciones de un mismo indicador.

---

## Etapa 5. Estabilización, documentación y evolución

**Objetivo:** asegurar que la solución pueda mantenerse y crecer sin depender de conocimiento informal.

### Actividades

- Revisar seguridad, permisos y exposición de datos.
- Verificar backups y ejecutar una prueba de restauración.
- Revisar logs, errores y disponibilidad.
- Revisar costos y consumo de los servicios.
- Documentar despliegues, configuración y recuperación.
- Capacitar a los colaboradores.
- Recoger comentarios y priorizar mejoras.
- Definir el siguiente ciclo de desarrollo.

### Entregables

- Documentación técnica y operativa.
- Procedimiento de backup y recuperación.
- Lista de incidencias y mejoras.
- Revisión de costos y seguridad.
- Hoja de ruta de evolución.

### Criterio de salida

La plataforma puede utilizarse en la operación habitual, tiene responsables definidos y cuenta con procedimientos básicos de mantenimiento y recuperación.

---

## 3. Orden sugerido de prioridades

Para evitar que el proyecto se vuelva demasiado grande, se recomienda priorizar de la siguiente manera:

### Prioridad alta

- Publicar el sitio nuevo.
- Centralizar clientes y proyectos.
- Implementar autenticación.
- Registrar ingresos, gastos y horas.
- Contar con backups y permisos correctos.

### Prioridad media

- Panel de indicadores.
- Importaciones asistidas desde Excel.
- Filtros y búsquedas avanzadas.
- Automatizaciones recurrentes.

### Prioridad futura

- Portal para clientes.
- Integraciones externas.
- Data Warehouse.
- Herramientas BI independientes.
- Analítica avanzada y modelos predictivos.

## 4. Dependencias entre etapas

```text
Etapa 0: Relevamiento
       |
       +----------------------+
       |                      |
       v                      v
Etapa 1: Sitio          Etapa 2: Base de datos
       :                      |
       :..(formulario).......>|
                              v
                       Etapa 3: Aplicación
                              |
                              v
                       Etapa 4: Analítica
                              |
                              v
                       Etapa 5: Estabilización
```

La publicación del sitio y el diseño de la base de datos pueden avanzar en paralelo una vez completado el relevamiento. La aplicación depende del modelo de datos y de las reglas de acceso. La analítica depende de que exista información confiable y definiciones claras de los indicadores.

*(v1.1)* La línea punteada indica que el formulario del sitio solo puede guardar consultas cuando exista la tabla de la Etapa 2. Hasta entonces, se publica sin formulario o con un contacto alternativo (decisión pendiente).

## 5. Gestión del proyecto

Se recomienda trabajar en ciclos cortos:

1. Seleccionar un entregable pequeño.
2. Definir qué significa que esté terminado.
3. Implementarlo en un entorno de prueba.
4. Validarlo con datos y usuarios reales controlados.
5. Documentarlo.
6. Publicarlo.
7. Recoger observaciones y ajustar prioridades.

Mantener un repositorio Git para el código y los scripts SQL. No almacenar contraseñas, tokens ni archivos con información sensible en el repositorio.

*(v1.1)* Cada ciclo usa el flujo de ramas y Pull Requests de [flujo-git.md](../flujo-git.md). Desde la Etapa 1, cada Pull Request tiene una vista previa en Cloudflare antes de publicarse.

## 6. Decisiones que deben cerrarse antes de producción

- Confirmar proveedor y administración del dominio.
- Verificar si el hosting actual presta otros servicios, especialmente correo.
- Definir presupuesto mensual y límites de consumo.
- Confirmar roles y permisos de los colaboradores.
- Definir política de backups y retención.
- Determinar qué información personal o confidencial se almacenará y qué obligaciones legales aplican.
- Establecer quién será responsable de administrar usuarios, datos y servicios.
- *(v1.1)* Destino del formulario del sitio al publicarlo.
- *(v1.1)* Visibilidad del repositorio (público o privado).
- *(v1.1)* Plan de Supabase para producción.

## 7. Indicadores de avance del proyecto

El avance puede medirse con criterios verificables:

| Indicador | Evidencia |
|---|---|
| Sitio publicado | Dominio operativo y HTTPS válido. |
| Datos centralizados | Registros migrados y conciliados. |
| Acceso controlado | Pruebas de roles y permisos aprobadas. |
| Gestión operativa | Flujos principales ejecutados desde la aplicación. |
| Analítica disponible | Indicadores contrastados con consultas de control. |
| Recuperación probada | Restauración de backup completada. |
| Documentación | Procedimientos y arquitectura actualizados. |

## 8. Resultado esperado

Al finalizar la primera versión, la empresa contará con:

- Un sitio institucional actualizado.
- Una base de datos centralizada.
- Una aplicación privada para la gestión interna.
- Información de clientes, proyectos, facturación, gastos y horas organizada.
- Indicadores básicos para monitorear la operación.
- Una base tecnológica preparada para sumar automatizaciones, analítica avanzada e integraciones futuras.

---

## Cambios de la versión 1.1 (7/12/2026)

| Sección | Cambio | Motivo |
|---|---|---|
| 1 | Se agregó el punto de partida y la equivalencia con la hoja de ruta anterior. | Conectar este plan con lo ya hecho en el repositorio. |
| 2 | Se agregó la versión que se publica al cerrar cada etapa. | Convención SemVer del ADR-005. |
| Etapa 0 | Se sumaron el primer Pull Request (ya hecho) y el cierre de decisiones pendientes; el inventario incluye el correo. | Registrar el punto de partida; varias decisiones condicionan las etapas 1 y 2. |
| Etapa 1 | Cloudflare Workers en lugar de Pages; sin build; DNS en Cloudflare; formulario, privacidad, redirecciones y baja de GitHub Pages. | [ADR-010](../decisiones/ADR-010-cloudflare-y-dominio.md) y estado real del sitio. |
| Etapa 2 | Plan de Supabase, ambientes, migraciones con la CLI, carpeta `etl/`, tabla de consultas, datos fuera del repositorio, límites del plan gratis. | [ADR-011](../decisiones/ADR-011-supabase.md) y [ADR-012](../decisiones/ADR-012-seguridad-y-datos.md). |
| Etapa 3 | Decisión de tecnología de la app como primera actividad; clave secreta en lugar de `service_role`. | La tecnología no estaba definida; Supabase está retirando `service_role`. |
| Etapa 4 | Indicador de consultas por canal. | El formulario ya guarda las etiquetas UTM. |
| 4 | Dependencia del formulario con la Etapa 2. | Hasta tener la tabla, el formulario no puede guardar. |
| 5 y 6 | Referencia al flujo de Git y tres decisiones nuevas. | Mismo motivo que en el documento 01. |
