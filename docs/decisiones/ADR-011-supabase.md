# ADR-011 · Supabase para base de datos y autenticación; Python para procesar datos

- Estado: Propuesta. Se acepta al cerrar la Etapa 0.
- Fecha: 2026-12-07
- Reemplaza: la idea de un "servidor propio en Python" de la hoja de ruta del 4/12. No tenía ADR; estaba en la arquitectura anterior.

## Contexto

La plataforma necesita:
- una base de datos relacional central;
- inicio de sesión para el titular y los colaboradores;
- permisos por rol;
- un lugar donde procesar e importar planillas.

El [documento 01](../proyecto/01-descripcion-y-alcance.md) prioriza servicios administrados para no mantener servidores y deja afuera los servidores propios y los VPS.

Datos de Supabase revisados el 7/12/2026:
- **Plan gratis:** base de 500 MB, hasta 2 proyectos activos. El proyecto se pausa después de una semana de poca actividad ([Supabase](https://supabase.com/kb/faqs/platform/database-only-cost)) y no incluye backups automáticos.
- **Plan Pro:** desde US$ 25 por mes. Sin pausas y con backups diarios guardados 7 días.
- **Claves:** las claves `anon` y `service_role` se están retirando. Las reemplazan la clave **publicable** (`sb_publishable_...`) y la **secreta** (`sb_secret_...`) ([guía de migración de claves](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys)).

## Decisión

- **Base de datos:** PostgreSQL administrado en **Supabase**. Es PostgreSQL estándar, así que se puede exportar y llevar a otro proveedor.
- **Autenticación:** **Supabase Auth**. Cada usuario tiene un perfil (`profiles`) con su rol.
- **Permisos:** **Row Level Security (RLS)** en todas las tablas, desde la primera migración. La interfaz nunca es la barrera de seguridad.
- **Esquema como código:** con la **CLI de Supabase**:
  - cada cambio es una migración SQL en `supabase/migrations/` y entra por Pull Request;
  - `supabase/seed.sql` tiene datos de prueba ficticios;
  - para desarrollar se usa una base local con la CLI.
- **Procesamiento:** **Python** (pandas) y SQL en `etl/`, para importar planillas, validar, transformar y calcular indicadores. Los scripts corren en tu compu con la clave secreta, leída desde `.env`.
- **Claves:**
  - El navegador (sitio y aplicación) usa solo la clave publicable.
  - La clave secreta solo se usa en `etl/` o en servidores, nunca en el navegador ni en el repositorio.
  - Desde el inicio se usan las claves nuevas, no las legacy.
- **Plan:**
  - Se desarrolla en el plan gratis, con datos ficticios.
  - **Antes de cargar datos reales**, se elige una de dos opciones (decisión D3 de la arquitectura): pasar a Pro, o mantener el plan gratis con backups propios (exportación periódica con la CLI) **probados con una restauración**.
- **Evolución:** un backend propio (FastAPI) queda para cuando haya una necesidad concreta, como dice la sección 13 del documento 01.

## Consecuencias

- No hay servidores que mantener. Base, autenticación y API vienen juntas.
- Toda la seguridad de datos depende de escribir bien las políticas RLS. Por eso se prueban con usuarios de distintos roles antes de habilitar cada módulo (Etapa 3).
- **Plan gratis:** la pausa por inactividad y la falta de backups lo hacen apto para desarrollar, pero no para la operación real sin backups propios.
- **Dependencia del proveedor:** se mitiga porque es PostgreSQL estándar, con migraciones en el repositorio y exportaciones periódicas.
- Hay que instalar Docker en tu compu para la base local. Si resulta pesado, se puede desarrollar contra un proyecto de prueba en la nube.

## Revisar cuando

- Se acerquen los límites del plan elegido (tamaño, usuarios o tráfico).
- Haga falta lógica que no se resuelve con SQL, RLS y funciones de la base.
- Supabase cambie sus planes o su manejo de claves.
