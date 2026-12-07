# Plan de la etapa 1 · Vitrina

Actualizado: 4/12/2026 · Versión al cerrar: `v0.1.0`

**Objetivo:** la home de Vixel Media (consultora de datos y tecnología) publicada en `https://vixel-media.github.io/platform/`, con un formulario para pedir una sesión de claridad que valida los datos y muestra el registro en la consola del navegador. No guarda nada y no se difunde.

**Forma de trabajo:** Claude armó el esqueleto (estructura, estilos, tema, contrato, publicación y documentación). Vos escribís las partes que más enseñan. Cada tarea va en su propia rama y se une con un Pull Request; antes de unirlo, pedile a Claude "revisá la Tarea N" y él lee los archivos de tu carpeta.

## Tareas

| # | Tarea | Quién | Archivo | Rama sugerida |
|---|---|---|---|---|
| 0 | Subir el esqueleto y activar Pages | Vos | todo el repositorio | `chore/project-scaffold` |
| 1 | Agregar las fuentes | Vos | `web/fonts/` | `chore/self-hosted-fonts` |
| 2 | Escribir el formulario en HTML | Vos | `web/index.html` | `feat/registration-form-markup` |
| 3 | Programar el adaptador local | Vos | `web/js/submit/submit-local.js` | `feat/local-submit-adapter` |
| 4 | Programar la lógica del formulario | Vos | `web/js/form.js` | `feat/registration-form-logic` |
| 5 | Cerrar la etapa | Juntos | docs + versión `v0.1.0` | `docs/close-stage-1` |

- [ ] Tarea 0 · Subir el esqueleto y activar Pages
- [ ] Tarea 1 · Agregar las fuentes
- [ ] Tarea 2 · Escribir el formulario en HTML
- [ ] Tarea 3 · Programar el adaptador local
- [ ] Tarea 4 · Programar la lógica del formulario
- [ ] Tarea 5 · Cerrar la etapa

---

## Tarea 0 · Subir el esqueleto y activar Pages

Es tu primer ciclo completo: rama → commit → push → Pull Request → unir. Los comandos están explicados en [`flujo-git.md`](flujo-git.md).

1. Abrí la carpeta `platform` en VS Code y una terminal (*Terminal → Nueva terminal*).
2. Creá a mano el archivo `.github/workflows/deploy-pages.yml` (en VS Code: *Nuevo archivo* y escribí la ruta completa; las carpetas se crean solas) y pegá el contenido que te pasó Claude. Es el único archivo que Claude no puede escribir desde afuera: los workflows ejecutan código en GitHub, así que tu compu los protege.
3. Creá la rama, guardá los cambios y subilos:
   ```
   git switch -c chore/project-scaffold
   git add .
   git commit -m "chore: add project scaffold"
   git push -u origin chore/project-scaffold
   ```
   La primera vez que subas algo, se abre el navegador para que autorices a Git con tu cuenta de GitHub.
4. **Antes de unir**, activá Pages: en GitHub, repositorio `platform` → *Settings* → *Pages* → en *Build and deployment*, *Source* = **GitHub Actions**.
5. En GitHub va a aparecer un aviso amarillo con el botón **Compare & pull request**. Tocalo, revisá la lista de archivos y tocá **Create pull request**. Después, **Merge pull request** y **Delete branch**.
6. En la pestaña *Actions* vas a ver correr "Publicar en GitHub Pages". Cuando termine en verde, la página está en `https://vixel-media.github.io/platform/`.
7. Volvé a `main` en tu compu y traé lo que se unió:
   ```
   git switch main
   git pull
   ```

**Terminado cuando:** la página se ve online, el botón de la luna/sol cambia el tema, y en tu compu estás en `main` actualizado.

---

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

## Tarea 5 · Cerrar la etapa (juntos)

1. Revisión final de Claude sobre todo el código.
2. Actualizar los documentos si algo cambió en el camino.
3. Marcar la versión:
   ```
   git tag v0.1.0
   git push origin v0.1.0
   ```
4. En `ARQUITECTURA.md`, pasar la etapa actual a **2 · Captura** y decidir su destino: planilla o hosting con servidor propio.

## La etapa 1 está terminada cuando

- [ ] La página está online en `vixel-media.github.io/platform/`.
- [ ] Se ve bien en celular y compu, en modo claro y oscuro.
- [ ] El formulario pasa las cinco pruebas de la Tarea 4.
- [ ] Ninguna fuente ni archivo da error 404.
- [ ] Todo entró a `main` por Pull Request.
- [ ] Existe la versión `v0.1.0`.
