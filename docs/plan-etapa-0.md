# Plan de la Etapa 0 · Relevamiento y preparación

Actualizado: 7/12/2026

**Objetivo:** reducir incertidumbres antes de contratar servicios o tocar el dominio, el hosting o el WordPress actuales ([documento 02](proyecto/02-etapas-de-desarrollo.md#etapa-0-relevamiento-y-preparación)).

**Criterio de salida:** el alcance de la primera versión, los datos a migrar y las tecnologías iniciales están confirmados. En la práctica: las tablas de este plan están completas, las decisiones D1 a D4 están cerradas y los ADR-010, 011 y 012 pasaron de "Propuesta" a "Aceptada" (o se corrigieron).

**Forma de trabajo:** casi todo lo hacés vos, porque necesita tus accesos (dominio, hosting, planillas). Completá las tablas directamente en este archivo, o pasale los datos a Claude para que las complete y te ayude a analizarlos.

> **Importante:** este archivo va a GitHub. No pegues acá contraseñas, claves ni datos de clientes. Para los accesos, anotá solo **quién** los tiene, no cuáles son.

## Tareas

- [x] 0.1 · Subir el código al repositorio (primer Pull Request) · hecho el 7/12/2026
- [ ] 0.2 · Inventario de dominio, DNS y correo
- [ ] 0.3 · Inventario del sitio WordPress
- [ ] 0.4 · Inventario de fuentes de datos (planillas)
- [ ] 0.5 · Usuarios, roles y permisos
- [ ] 0.6 · Prioridades de la primera versión
- [ ] 0.7 · Modelo preliminar de entidades
- [ ] 0.8 · Estimación de costos
- [ ] 0.9 · Cerrar las decisiones pendientes

---

## 0.1 · Subir el código al repositorio (primer Pull Request)

**Hecho el 7/12/2026:** el commit `feat: add stage 1 landing with registration form` entró a `main` desde la rama `feat/stage-1-landing`, y el sitio está publicado en `vixel-media.github.io/platform/`. Los pasos quedan como referencia del ciclo completo.

Todo lo hecho hasta entonces (sitio, efectos y documentación) estaba en tu compu, pero todavía no en GitHub. Es tu primer ciclo completo: rama → commit → push → Pull Request → unir. Los comandos están explicados en [`flujo-git.md`](flujo-git.md).

1. Abrí la carpeta `platform` en VS Code y una terminal (*Terminal → Nueva terminal*). Fijate que la ruta termine en `\platform>`.
2. Creá la rama, guardá los cambios y subilos:
   ```
   git switch -c chore/project-scaffold
   git add .
   git commit -m "feat: add scaffold, company home, visual effects and project docs"
   git push -u origin chore/project-scaffold
   ```
   La primera vez que subas algo, se abre el navegador para que autorices a Git con tu cuenta de GitHub.
3. **Antes de unir**, activá GitHub Pages: repositorio `platform` → *Settings* → *Pages* → en *Build and deployment*, *Source* = **GitHub Actions**. Es el hosting de transición hasta la Etapa 1 ([ADR-001](decisiones/ADR-001-github-pages.md)).
4. En GitHub tocá **Compare & pull request**, revisá la lista de archivos y tocá **Create pull request**. Después, **Merge pull request** y **Delete branch**.
5. En la pestaña *Actions* vas a ver correr "Publicar en GitHub Pages". Cuando termine en verde, el sitio está en `https://vixel-media.github.io/platform/`.
6. Volvé a `main` en tu compu y traé lo que se unió:
   ```
   git switch main
   git pull
   ```

**Terminado cuando:** el sitio se ve en `vixel-media.github.io/platform/` y en tu compu estás en `main` actualizado.

---

## 0.2 · Inventario de dominio, DNS y correo

Es lo más delicado del proyecto. Al mover el DNS a Cloudflare (Etapa 1), cualquier registro que falte puede cortar el correo o alguna verificación.

- **DNS:** la "guía telefónica" del dominio. Dice a qué servidor va cada cosa. Ej.: el registro **MX** dice a qué servidor llega el correo de `@tudominio`.
- **Servidores de nombres (NS):** quién administra esa guía. Hoy probablemente sea tu hosting; en la Etapa 1 pasa a ser Cloudflare.

**Cómo ver los registros desde tu compu.** En la terminal de Windows, cambiando `tudominio.com` por el tuyo:

```
nslookup -type=NS tudominio.com
nslookup -type=MX tudominio.com
nslookup -type=TXT tudominio.com
nslookup -type=A tudominio.com
nslookup -type=CNAME www.tudominio.com
```

Si el panel del hosting permite **exportar la zona DNS** completa, guardá ese archivo en `datos/` (no en el repositorio). Es la lista más confiable.

| Dato | Valor | Dónde se ve |
|---|---|---|
| Dominio | | |
| Registrador (dónde se compró) | | Factura o mail de compra |
| Vencimiento del dominio | | Panel del registrador |
| Servidores de nombres (NS) actuales | | `nslookup -type=NS` |
| Proveedor y plan de hosting | | Factura |
| Vencimiento del hosting | | Panel del hosting |
| ¿El hosting da el correo de `@tudominio`? | Sí / No | Panel del hosting |
| Registros MX (correo) | | `nslookup -type=MX` |
| Registro SPF (TXT que empieza con `v=spf1`) | | `nslookup -type=TXT` |
| Registros DKIM y DMARC | | Panel del correo |
| Otros TXT (verificaciones de Google, Microsoft, etc.) | | `nslookup -type=TXT` |
| A o CNAME del dominio y de `www` (hacia dónde apunta la web) | | `nslookup -type=A` y `CNAME` |
| Quién tiene acceso al registrador, al hosting y al correo | | — |

**Terminado cuando:** la tabla está completa y tenés la zona DNS exportada (o la lista de registros) guardada en `datos/`.

---

## 0.3 · Inventario del sitio WordPress

Sirve para saber qué se pierde y qué hay que redirigir cuando el dominio pase al sitio nuevo.

1. **Páginas y direcciones.** Abrí `tudominio.com/wp-sitemap.xml` (o `/sitemap.xml` si usás un plugin de SEO). Es la lista de direcciones del sitio.
2. **Formularios.** ¿Hay formularios de contacto? ¿A qué mail o servicio mandan?
3. **Plugins y servicios externos.** Analítica, chat, newsletter, pagos.
4. **Contenido a conservar.** Textos, imágenes o artículos que conviene pasar al sitio nuevo.
5. **Direcciones con visitas o enlaces.** Si tenés Google Search Console o analítica, anotá las más visitadas.

| Dirección vieja | ¿Tiene visitas o enlaces? | Qué hacer | Dirección nueva |
|---|---|---|---|
| `/` | | Reemplazar por la home nueva | `/` |
| | | Redirigir / Pasar contenido / Descartar | |

**Terminado cuando:** está la lista de direcciones con su destino y sabés qué formularios y plugins hay. Con esto se arma el archivo de redirecciones en la Etapa 1.

---

## 0.4 · Inventario de fuentes de datos (planillas)

**Regla:** las planillas reales y sus copias van en una carpeta `datos/` dentro de `platform`. Git la ignora ([ADR-012](decisiones/ADR-012-seguridad-y-datos.md)), así que nunca se suben.

Para cada archivo:

| Archivo | Qué registra | Filas aprox. | Período | Quién lo actualiza | ¿Tiene un identificador único? | Problemas detectados |
|---|---|---|---|---|---|---|
| | Clientes / Proyectos / Facturas / Gastos / Horas | | | | | Duplicados, vacíos, formatos mezclados… |

Si querés, Claude arma un script de Python con pandas que lea cada planilla de `datos/` y te dé el perfil automáticamente: filas, columnas, vacíos, duplicados y tipos de dato.

**Terminado cuando:** cada planilla está en la tabla y sabés qué datos son prioritarios para migrar.

---

## 0.5 · Usuarios, roles y permisos

Definí quién va a usar la aplicación y qué puede hacer en cada módulo: **E** = ver y editar, **V** = solo ver, **—** = sin acceso. La fila de colaborador es una propuesta para discutir.

| Rol | Personas | Clientes | Proyectos | Facturación y gastos | Horas | Usuarios | Panel |
|---|---|---|---|---|---|---|---|
| Titular (administrador) | | E | E | E | E | E | V |
| Colaborador *(propuesta)* | | V (solo sus proyectos) | V (solo los suyos) | — | E (solo sus horas) | — | — |

**Terminado cuando:** están todos los roles, con personas y permisos confirmados. Con esto se escriben las políticas RLS de la Etapa 2.

---

## 0.6 · Prioridades de la primera versión

Marcá lo que entra en la primera versión. La lista sale del [documento 02](proyecto/02-etapas-de-desarrollo.md#3-orden-sugerido-de-prioridades).

- [ ] Publicar el sitio nuevo en el dominio
- [ ] Centralizar clientes y proyectos
- [ ] Autenticación (titular y colaboradores)
- [ ] Registrar ingresos y gastos
- [ ] Registrar horas
- [ ] Backups y permisos correctos
- [ ] Consultas del sitio guardadas en la base
- [ ] Panel de indicadores
- [ ] Importación asistida desde Excel
- [ ] Filtros y búsquedas avanzadas

---

## 0.7 · Modelo preliminar de entidades

Es un **borrador para validar** con el inventario de planillas (0.4) y los roles (0.5). Los nombres de las tablas van en inglés, como el resto del código ([ADR-005](decisiones/ADR-005-convenciones.md)).

```mermaid
erDiagram
    clients ||--o{ projects : "tiene"
    clients ||--o{ invoices : "recibe"
    projects ||--o{ invoices : "se factura en"
    projects ||--o{ time_entries : "acumula"
    projects ||--o{ expenses : "puede tener"
    collaborators ||--o{ time_entries : "carga"
    collaborators ||--o| profiles : "inicia sesión como"
    inquiries }o--o| clients : "puede convertirse en"
```

| Tabla | Qué guarda | Tipo de dato |
|---|---|---|
| `clients` | Clientes y su estado | Maestro |
| `projects` | Proyectos, cliente, fechas y estado | Maestro |
| `collaborators` | Personas que trabajan en proyectos | Maestro |
| `profiles` | Usuario de la aplicación y su rol (vinculado a Supabase Auth) | Maestro |
| `invoices` | Facturas e ingresos | Movimiento |
| `expenses` | Gastos operativos, con proyecto opcional | Movimiento |
| `time_entries` | Horas por colaborador, proyecto y fecha | Movimiento |
| `inquiries` | Consultas del formulario del sitio ([contrato](contrato-registro.md)) | Movimiento |

Separar **maestros** (cosas que existen: clientes, proyectos) de **movimientos** (cosas que pasan: facturas, horas) es una de las consideraciones de la Etapa 2.

**Terminado cuando:** el diagrama refleja las planillas reales y está validado. En la Etapa 2 se convierte en el diagrama entidad-relación definitivo.

---

## 0.8 · Estimación de costos

Datos verificados el 7/12/2026. Los precios cambian: confirmalos antes de contratar.

| Servicio | Plan | Costo | A tener en cuenta |
|---|---|---|---|
| Cloudflare (DNS y sitio) | Gratis | US$ 0 | Los pedidos a archivos estáticos son gratis ([Cloudflare](https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/)). |
| Supabase | Free | US$ 0 | Base de 500 MB; hasta 2 proyectos activos; el proyecto **se pausa** después de una semana sin actividad; **sin backups automáticos** ([Supabase](https://supabase.com/kb/faqs/platform/database-only-cost)). |
| Supabase | Pro | Desde US$ 25 por mes | No se pausa; backups diarios guardados 7 días; trae límite de gasto activado por defecto ([Supabase](https://supabase.com/docs/guides/platform/billing-faq)). |
| Dominio | — | *(completar)* | Renovación anual en el registrador. |
| Hosting actual | — | *(completar)* | No se cancela hasta verificar el correo y cerrar la Etapa 1. |

**Terminado cuando:** está definido el presupuesto mensual y, con él, la decisión D3.

---

## 0.9 · Cerrar las decisiones pendientes

Con los inventarios completos, se cierran las decisiones de la [arquitectura](ARQUITECTURA.md#decisiones-pendientes):

- [ ] **D1** · Qué hace el formulario al publicar el sitio.
- [ ] **D2** · Visibilidad del repositorio.
- [ ] **D3** · Plan de Supabase para producción.
- [ ] **D4** · Dirección principal del sitio (con `www` o sin `www`).
- [ ] Pasar los ADR-010, 011 y 012 a "Aceptada", o corregirlos.
- [ ] Pasar los documentos [01](proyecto/01-descripcion-y-alcance.md) y [02](proyecto/02-etapas-de-desarrollo.md) a "Validado".

La D5 (tecnología de la aplicación privada) se decide antes de la Etapa 3.

## La Etapa 0 está terminada cuando

- [x] El código está en GitHub y el sitio se ve en GitHub Pages.
- [ ] Están completos los inventarios de dominio, WordPress y planillas.
- [ ] Están definidos los roles, las prioridades y el modelo preliminar.
- [ ] Hay presupuesto mensual y estimación de costos.
- [ ] Las decisiones D1 a D4 están cerradas y los ADR actualizados.
