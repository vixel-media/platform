# Flujo de trabajo con Git

Actualizado: 7/12/2026

Cada tarea sigue el mismo ciclo. Los comandos van en la terminal de VS Code (*Terminal → Nueva terminal*), parada en la carpeta `platform`.

## Palabras que vas a usar

- **Rama:** una copia paralela del código donde trabajás sin tocar lo publicado. Ej.: `feat/registration-form-markup`.
- **Commit:** una foto guardada de tus cambios, con un mensaje que dice qué hiciste.
- **Push:** subir tus commits a GitHub.
- **Pull Request (PR):** el pedido para unir tu rama a `main`. Es donde se revisa antes de publicar.
- **Merge:** unir la rama a `main`. Al unir, el sitio se vuelve a publicar solo: hoy en GitHub Pages y, desde la Etapa 1, en Cloudflare.

## El ciclo de cada tarea

```
# 1. Partir de main actualizado
git switch main
git pull

# 2. Crear la rama de la tarea
git switch -c feat/nombre-de-la-tarea

# 3. Trabajar... y guardar cambios (podés hacer varios commits)
git add .
git commit -m "feat: describe what you did"

# 4. Subir la rama
git push -u origin feat/nombre-de-la-tarea
```

5. En GitHub: **Compare & pull request** → completá la descripción → **Create pull request**. Desde la Etapa 1, Cloudflare agrega al PR un link de **vista previa** con el sitio tal como quedaría.
6. Pedile a Claude "revisá la Tarea N". Si hay cambios, los hacés en la misma rama, `git add .`, `git commit` y `git push` (sin `-u`): el PR se actualiza solo.
7. Cuando está aprobado: **Merge pull request** → **Delete branch**.
8. En tu compu:
   ```
   git switch main
   git pull
   git branch -d feat/nombre-de-la-tarea
   ```

## Nombres de rama

| Prefijo | Para qué | Ejemplo |
|---|---|---|
| `feat/` | Algo nuevo que se ve o se usa | `feat/registration-form-logic` |
| `fix/` | Arreglar algo que falla | `fix/email-validation` |
| `docs/` | Solo documentación | `docs/close-stage-1` |
| `chore/` | Mantenimiento que no cambia lo que se ve | `chore/self-hosted-fonts` |

## Mensajes de commit (Conventional Commits)

Formato: `tipo: qué hiciste`, en inglés, corto y en presente. Los tipos son los mismos que los prefijos de rama.

- `feat: add registration form markup`
- `fix: trim spaces before validating name`
- `docs: add ADR-013 about the contact form at launch`
- `chore: add self-hosted fonts`

## Lo que nunca entra al repositorio

El repositorio guarda código y documentación, nunca datos ni secretos ([ADR-012](decisiones/ADR-012-seguridad-y-datos.md)):

- **Claves y contraseñas:** van en `.env`, que Git ignora. La clave secreta de Supabase (`sb_secret_...`) nunca se escribe en un archivo del repositorio.
- **Planillas, exportaciones y backups con datos reales:** van en `datos/`, que Git ignora.
- **Antes de cada commit**, mirá la lista de `git status`. Si aparece un `.xlsx`, un `.env` o algo de `datos/`, no hagas `git add .`: avisale a Claude.

Si algo sensible llegó a subirse, borrarlo en un commit nuevo **no alcanza**, porque queda en el historial. Hay que cambiar la clave (rotarla) y pedir ayuda para limpiar el historial.

Los cambios de la base de datos (Etapa 2) también siguen este ciclo: cada migración en `supabase/migrations/` entra por Pull Request.

## Comandos para orientarte

| Comando | Qué te dice |
|---|---|
| `git status` | En qué rama estás y qué archivos cambiaste |
| `git log --oneline -5` | Los últimos 5 commits |
| `git branch` | Tus ramas locales; la actual tiene `*` |
| `git diff` | Qué cambiaste y todavía no guardaste en un commit |

## Si algo sale mal

- **"Your branch is behind"**: alguien (o vos, en GitHub) unió cambios. Hacé `git pull`.
- **Te equivocaste de rama antes de hacer commit:** `git switch -c rama-correcta` se lleva tus cambios a una rama nueva.
- **Falló la publicación en GitHub Pages (pestaña *Actions*):**
  - Abrí la ejecución en rojo y leé el error del paso que falló.
  - **No uses *Re-run jobs*.** El reintento vuelve a empaquetar el sitio dentro de la misma ejecución, el paso "Publicar" encuentra dos paquetes (`Multiple artifacts named "github-pages"`) y falla siempre.
  - En su lugar, entrá a *Actions* → *Publicar en GitHub Pages* → **Run workflow** (rama `main`). Eso arranca una ejecución nueva y limpia.
  - Si el error habla de problemas de GitHub (`Fetching artifact metadata failed`), mirá [githubstatus.com](https://www.githubstatus.com/) y probá más tarde.
  - Mientras tanto, el sitio sigue mostrando la última versión que se publicó bien: no se rompe.
- **Cualquier otro error:** copiá el mensaje completo y pasáselo a Claude antes de probar comandos que borren cosas.
