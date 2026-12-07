# Plan de la Etapa 1 · Publicación del sitio institucional

Actualizado: 7/12/2026 · Versión al cerrar: `v0.1.0`

**Objetivo:** la home de Vixel Media publicada en el dominio de la empresa, con HTTPS, desde Cloudflare, sin cortar el correo ni perder visitas del WordPress anterior ([documento 02](proyecto/02-etapas-de-desarrollo.md#etapa-1-publicación-del-sitio-institucional)).

**Criterio de salida:** el sitio es accesible desde el dominio, funciona en los principales navegadores y no presenta errores críticos.

**Antes de empezar:** la Etapa 0 tiene que tener completos el inventario de DNS y correo (0.2) y el de WordPress (0.3), y cerradas las decisiones D1 y D4. La Parte A se puede hacer en paralelo con la Etapa 0.

**Forma de trabajo:**
- Las partes A y B son código: vos escribís y Claude revisa ("revisá la Tarea N").
- La Parte C se hace en paneles (Cloudflare, registrador del dominio, hosting), con tus accesos. Claude prepara los archivos de configuración y las listas de control.

Cada tarea va en su propia rama y entra por Pull Request ([flujo-git.md](flujo-git.md)). La antigua Tarea 0 (primer Pull Request) ahora es la [tarea 0.1 de la Etapa 0](plan-etapa-0.md#01--subir-el-código-al-repositorio-primer-pull-request).

## Tareas

| # | Tarea | Parte | Archivo o lugar | Rama sugerida |
|---|---|---|---|---|
| 1 | Agregar las fuentes | A · Terminar el sitio | `web/fonts/` | `chore/self-hosted-fonts` |
| 2 | Escribir el formulario en HTML | A | `web/index.html` | `feat/registration-form-markup` |
| 3 | Programar el adaptador local | A | `web/js/submit/submit-local.js` | `feat/local-submit-adapter` |
| 4 | Programar la lógica del formulario | A | `web/js/form.js` | `feat/registration-form-logic` |
| 5 | Aplicar la decisión D1 sobre el formulario | B · Preparar para producción | `web/` | `feat/contact-at-launch` |
| 6 | Texto de privacidad | B | `web/privacidad.html` | `docs/privacy-notice` |
| 7 | Página 404 y redirecciones desde WordPress | B | `web/404.html`, `web/_redirects` | `feat/redirects` |
| 8 | Metadatos para compartir y revisión final | B | `web/index.html` | `chore/launch-meta` |
| 9 | Respaldos antes de tocar nada | C · Publicar en el dominio | Hosting y WordPress | — |
| 10 | Cloudflare: cuenta, zona y servidores de nombres | C | Cloudflare y registrador | — |
| 11 | Conectar el repositorio a Cloudflare | C | `wrangler.jsonc` | `chore/cloudflare-workers` |
| 12 | Dominio y HTTPS | C | Cloudflare | — |
| 13 | Verificación y plan de vuelta atrás | C | — | — |
| 14 | Cerrar la etapa | Juntos | docs, GitHub Pages, versión | `docs/close-stage-1` |

- [ ] Tarea 1 · Agregar las fuentes
- [ ] Tarea 2 · Escribir el formulario en HTML
- [ ] Tarea 3 · Programar el adaptador local
- [ ] Tarea 4 · Programar la lógica del formulario
- [ ] Tarea 5 · Aplicar la decisión D1 sobre el formulario
- [ ] Tarea 6 · Texto de privacidad
- [ ] Tarea 7 · Página 404 y redirecciones desde WordPress
- [ ] Tarea 8 · Metadatos para compartir y revisión final
- [ ] Tarea 9 · Respaldos antes de tocar nada
- [ ] Tarea 10 · Cloudflare: cuenta, zona y servidores de nombres
- [ ] Tarea 11 · Conectar el repositorio a Cloudflare
- [ ] Tarea 12 · Dominio y HTTPS
- [ ] Tarea 13 · Verificación y plan de vuelta atrás
- [ ] Tarea 14 · Cerrar la etapa

---

# Parte A · Terminar el sitio

## Tarea 1 · Agregar las fuentes

Las fuentes viven dentro del repositorio para que la página no dependa de un servicio externo ([ADR-006](decisiones/ADR-006-diseno-y-temas.md)).

1. Entrá a [fonts.google.com](https://fonts.google.com), buscá **Montserrat**, tocá *Get font* y después *Download all*. Repetí con **Hind Madurai**.
2. Descomprimí los dos archivos y copiá a `web/fonts/` exactamente estos tres:
   - `Montserrat-VariableFont_wght.ttf`
   - `HindMadurai-Regular.ttf`
   - `HindMadurai-SemiBold.ttf`
3. Probala en tu compu (ver [README](../README.md)): los títulos tienen que verse en Montserrat.

**Terminado cuando:** en la consola del navegador (F12) no aparece ningún error 404 de fuentes. Un 404 significa "archivo no encontrado": casi siempre es un nombre mal copiado.

---

## Tarea 2 · Escribir el formulario en HTML

**Dónde:** `web/index.html`, en el comentario que dice `TAREA 2`.

**Requisitos:**

1. El formulario es `<form id="registration-form" class="form" novalidate>`. `novalidate` le pide al navegador que no valide solo, porque eso lo hace nuestro JavaScript en la Tarea 4.
2. Lleva cinco campos y el atributo `name` de cada uno es **igual al contrato**: `name`, `email`, `industry`, `question`, `consent`.
3. Cada campo va dentro de `<div class="field">` con:
   - un `<label class="field__label">` cuyo `for` apunta al `id` del control;
   - el control con `class="field__input"`, `id`, `name` y `aria-describedby="<campo>-error"`;
   - un `<p class="field__error" id="<campo>-error"></p>` vacío, donde la Tarea 4 escribe los errores.
4. Detalles por campo:
   - `email`: `type="email"` y `autocomplete="email"`.
   - `industry`: un `<select>` con una única opción, `<option value="">Elegí tu rubro</option>`. El resto de las opciones las agrega `form.js` desde el contrato.
   - `question`: un `<textarea rows="4">`. En el label, marcá que es opcional con `<span class="field__optional">(opcional)</span>`.
   - `consent`: un `<div class="field field--checkbox">` con el checkbox primero y el label después: "Acepto que Vixel Media use estos datos para contactarme."
5. Al final, el botón `<button class="button" type="submit">Quiero mi sesión piloto</button>` y un `<p class="form-status" role="status"></p>` para el mensaje de resultado.

**Ejemplo resuelto (el primer campo):**

```html
<div class="field">
  <label class="field__label" for="name">Nombre</label>
  <input class="field__input" id="name" name="name" type="text"
         autocomplete="name" aria-describedby="name-error">
  <p class="field__error" id="name-error"></p>
</div>
```

**Terminado cuando:**
- El formulario se ve bien en modo claro y oscuro.
- El rubro muestra las 10 opciones (si ves solo "Elegí tu rubro", revisá el `name="industry"`).
- Tocar un label activa su campo.
- Con la tecla Tab se recorren todos los campos en orden.

---

## Tarea 3 · Programar el adaptador local

**Dónde:** `web/js/submit/submit-local.js`. La consigna paso a paso está en el comentario del archivo.

**Cómo probarlo sin el formulario:** con la página abierta en tu compu, abrí la consola (F12 → *Consola*) y pegá:

```js
import("./js/submit/index.js").then((m) => m.submitRegistration({ prueba: true })).then(console.log)
```

**Terminado cuando:** la consola muestra el registro de prueba y, unos 0,6 segundos después, `{ ok: true }`.

---

## Tarea 4 · Programar la lógica del formulario

**Dónde:** `web/js/form.js`. Completá las funciones con `TODO` en este orden: `readUtm` → `buildRecord` → `validate` → `showErrors` → `handleSubmit`. `renderIndustryOptions` ya está resuelta y sirve de ejemplo.

**Reglas:** las del [contrato](contrato-registro.md). Antes de validar, sacá los espacios sobrantes (`trim()`), pasá el email a minúsculas y convertí un `question` vacío en `null`.

**Mensajes sugeridos:**

| Caso | Mensaje |
|---|---|
| Nombre vacío | Contanos tu nombre. |
| Email vacío | Necesitamos tu email para escribirte. |
| Email con mal formato | Revisá el formato del email. |
| Rubro sin elegir | Elegí tu rubro. |
| Texto demasiado largo | Usá hasta 500 caracteres. |
| Consentimiento sin tildar | Necesitamos tu permiso para contactarte. |
| Envío correcto | ¡Listo! Te escribimos pronto. |
| Envío fallido | El mensaje que devuelve el adaptador. |

**Terminado cuando pasan estas cinco pruebas:**

1. Enviar vacío → errores en nombre, email, rubro y consentimiento, y el cursor queda en "Nombre".
2. Email `ana@` → aparece "Revisá el formato del email."
3. Todo bien → el botón se deshabilita un momento, la consola muestra el registro completo (con `id`, `created_at` y versiones), aparece el mensaje en verde y el formulario se vacía.
4. Abrir la página con `?utm_source=tiktok&utm_content=V0003` al final del link → el registro trae esas dos UTM y las otras en `null`.
5. Corregir un campo con error y volver a enviar → el error de ese campo desaparece.

---

# Parte B · Preparar para producción

Al publicar en el dominio, la página deja de ser privada: vence el [ADR-007](decisiones/ADR-007-sin-persistencia-ni-analitica.md). Estas tareas cubren lo que ese ADR pedía antes de difundirla.

## Tarea 5 · Aplicar la decisión D1 sobre el formulario

El formulario de las Tareas 2 a 4 no guarda nada: si alguien real lo completa en el dominio, la consulta se pierde. Según lo que se decida en la Etapa 0:

- **Opción a (recomendada): contacto directo hasta la Etapa 2.**
  - Se oculta el formulario y en su lugar va un botón que abre el mail (`mailto:`) o WhatsApp con un texto precargado.
  - El código del formulario queda en el repositorio, listo para encenderse.
  - En la Etapa 2, el adaptador nuevo lo conecta a la base y se vuelve a mostrar.
- **Opción b: conectar el formulario antes.** Requiere adelantar de la Etapa 2 la tabla `inquiries` con su política de inserción ([contrato](contrato-registro.md#etapa-2-de-contrato-a-tabla)) y escribir `web/js/submit/submit-supabase.js`. Después se cambia una línea en `submit/index.js`.

**Terminado cuando:** ninguna consulta real se puede perder, y la decisión quedó registrada en un ADR nuevo.

## Tarea 6 · Texto de privacidad

Si el sitio pide datos (formulario o contacto), tiene que decir para qué se usan, por cuánto tiempo y cómo pedir que se borren. En Argentina rige la Ley 25.326 ([documento 01, sección 8](proyecto/01-descripcion-y-alcance.md#8-requisitos-no-funcionales)).

1. Escribí `web/privacidad.html`, con el mismo encabezado y pie que la home.
2. Enlazala desde el pie y desde el texto del consentimiento.
3. Cuando el texto esté listo, cambiá `CONSENT_VERSION` en `web/js/contract.js` de `"borrador-0"` a la fecha del texto (ej.: `"2027-01"`).

Este plan no reemplaza el consejo de un profesional: conviene que alguien con conocimiento legal revise el texto.

## Tarea 7 · Página 404 y redirecciones desde WordPress

- **Página 404:** `web/404.html`, con el estilo del sitio y un enlace a la home. Cloudflare la muestra cuando una dirección no existe.
- **Redirecciones:** `web/_redirects`. Cada línea lleva la dirección vieja, la nueva y el código `301` (mudanza permanente). Sale del inventario de la [tarea 0.3](plan-etapa-0.md#03--inventario-del-sitio-wordpress). Ejemplo:

```text
/contacto/        /#registro      301
/servicios/       /#servicios     301
```

**Terminado cuando:** cada dirección vieja con visitas lleva a un lugar útil del sitio nuevo.

## Tarea 8 · Metadatos para compartir y revisión final

1. En `web/index.html`, agregá las etiquetas `og:title`, `og:description` y `og:image`, para que el link se vea bien al compartirlo en WhatsApp o LinkedIn.
2. **Quitá la línea `<meta name="robots" content="noindex, nofollow">`.** Hacelo recién en el último Pull Request antes de la Parte C, porque desde ese momento los buscadores pueden mostrar el sitio.
3. Pasale al sitio el informe de **Lighthouse** (en Chrome: F12 → pestaña *Lighthouse*) en celular y compu.

**Terminado cuando:** Lighthouse no marca errores de accesibilidad ni de buenas prácticas y el link se ve bien al compartirlo.

---

# Parte C · Publicar en el dominio

Estas tareas tocan el dominio real. Hacelas en un momento tranquilo, en orden, y con el inventario de la [tarea 0.2](plan-etapa-0.md#02--inventario-de-dominio-dns-y-correo) abierto al lado.

## Tarea 9 · Respaldos antes de tocar nada

1. **WordPress:** descargá una copia de los archivos y de la base de datos, desde el panel del hosting o con un plugin de respaldo.
2. **DNS:** exportá la zona DNS completa, si no lo hiciste en la Etapa 0.
3. Guardá todo en `datos/backups-wordpress/` (no va al repositorio) y en una copia fuera de tu compu.

**Terminado cuando:** podrías reconstruir el sitio viejo y su DNS solo con esos archivos.

## Tarea 10 · Cloudflare: cuenta, zona y servidores de nombres

1. Creá una cuenta en Cloudflare, con el mail de la empresa.
2. Agregá el dominio. Cloudflare va a leer los registros DNS actuales e importarlos.
3. **Comparalos uno por uno con el inventario 0.2:** MX, SPF, DKIM, DMARC, verificaciones y los A o CNAME de la web. Lo que falte, agregalo a mano. En esta tarea la web sigue apuntando al hosting viejo: todavía no cambia nada visible.
4. En el panel del registrador, cambiá los servidores de nombres por los dos que te indica Cloudflare.
5. Esperá a que Cloudflare marque el dominio como **activo**. Puede tardar desde minutos hasta 24 horas.
6. Mandá y recibí un mail de prueba en una casilla `@tudominio`.

**Terminado cuando:** Cloudflare administra el DNS, el WordPress sigue viéndose y el correo funciona.

## Tarea 11 · Conectar el repositorio a Cloudflare

El sitio se publica como un **Worker con archivos estáticos**: Cloudflare sirve la carpeta `web/` tal cual, sin código ni proceso de build ([ADR-010](decisiones/ADR-010-cloudflare-y-dominio.md)).

1. En la raíz del repositorio, creá `wrangler.jsonc`:

   ```jsonc
   {
     // Sitio institucional: Cloudflare sirve la carpeta web/ tal cual
     "name": "vixel-media-web",
     "compatibility_date": "2027-01-01", // la fecha del día en que lo crees
     "assets": {
       "directory": "./web",
       "not_found_handling": "404-page"
     },
     // Una URL de vista previa por cada Pull Request
     "preview_urls": true,
     "previews": {}
   }
   ```

   Los nombres de estas opciones salen de la [guía de Cloudflare para sitios estáticos](https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/). Confirmalos ahí al momento de hacerlo, porque pueden cambiar.
2. En Cloudflare: *Workers & Pages* → *Create* → importar un repositorio de GitHub. Autorizá a Cloudflare a ver la organización `vixel-media` y elegí `platform`.
3. Activá las compilaciones de vista previa (*preview builds*).
4. Uní el Pull Request con `wrangler.jsonc` y verificá que el sitio se vea en la dirección `*.workers.dev` que da Cloudflare.

**Terminado cuando:** cada Pull Request muestra un link de vista previa, y lo que entra a `main` se publica solo.

## Tarea 12 · Dominio y HTTPS

1. En el Worker: *Settings* → *Domains & Routes* → agregá el dominio elegido en la decisión D4 (por ejemplo `www.tudominio.com`).
2. Agregá una regla de redirección para que la otra forma del dominio (con o sin `www`) lleve a la principal.
3. Cloudflare emite el certificado HTTPS solo. Verificá el candado en el navegador.

**Terminado cuando:** el dominio muestra el sitio nuevo con HTTPS, con y sin `www`.

## Tarea 13 · Verificación y plan de vuelta atrás

**Lista de control:**

- [ ] Chrome, Firefox, Safari (o Edge) y un celular Android o iPhone.
- [ ] Modo claro y oscuro, y botón de pausa de animaciones.
- [ ] Formulario o contacto directo (según D1).
- [ ] Enlaces, imágenes, fuentes e ícono: ninguno da 404.
- [ ] Las direcciones viejas de WordPress redirigen bien.
- [ ] El correo `@tudominio` manda y recibe.
- [ ] La página de privacidad está enlazada.

**Plan de vuelta atrás:** si algo grave falla, en Cloudflare se quita el dominio del Worker y se vuelve a apuntar el registro de la web al hosting viejo. El WordPress sigue intacto mientras el hosting esté contratado. No canceles el hosting hasta cerrar esta etapa y confirmar dónde queda el correo.

**Terminado cuando:** todos los puntos de la lista están tildados y pasaron al menos 7 días sin problemas.

## Tarea 14 · Cerrar la etapa (juntos)

1. Desactivá GitHub Pages (*Settings* → *Pages*) y borrá `.github/workflows/deploy-pages.yml` en un Pull Request.
2. Si se decidió en D2, pasá el repositorio a privado.
3. Actualizá la documentación:
   - el ADR-010 pasa a "Aceptada";
   - el ADR-001 pasa a "Reemplazada por ADR-010";
   - el ADR-007 pasa a "Reemplazada" por el ADR del formulario (Tarea 5);
   - en `ARQUITECTURA.md`, la Etapa 1 pasa a "Hecha".
4. Marcá la versión:
   ```
   git tag v0.1.0
   git push origin v0.1.0
   ```
5. Decidí, con el inventario de correo, si el hosting viejo se puede cancelar.

## La Etapa 1 está terminada cuando

- [ ] El sitio está en el dominio, con HTTPS, con y sin `www`.
- [ ] Funciona en los navegadores principales, en celular y compu, en modo claro y oscuro.
- [ ] Ninguna consulta real se puede perder (decisión D1 aplicada).
- [ ] Hay texto de privacidad y no queda `noindex`.
- [ ] El correo funciona y las direcciones viejas redirigen.
- [ ] Cada Pull Request tiene vista previa en Cloudflare.
- [ ] GitHub Pages está desactivado y existe la versión `v0.1.0`.
