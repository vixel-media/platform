# ADR-012 · Seguridad y manejo de datos

- Estado: Propuesta. Se acepta al cerrar la Etapa 0.
- Fecha: 2026-12-07

## Contexto

Hasta ahora el repositorio solo tenía un sitio público sin datos ([ADR-007](ADR-007-sin-persistencia-ni-analitica.md)). Con la nueva etapa del proyecto va a guardar:
- el esquema de la base;
- las políticas de acceso;
- los scripts de importación;
- la aplicación privada.

Además, se van a manejar datos reales de clientes, facturación y horas. El [documento 01](../proyecto/01-descripcion-y-alcance.md) pide:
- seguridad desde el diseño y mínimo privilegio;
- secretos fuera del código;
- backups probados;
- respetar la normativa de datos personales.

En Argentina rige la Ley 25.326. Hay un proyecto para reemplazarla (expediente 3397-D-2026), que todavía no genera obligaciones ([resumen del proyecto](https://abogados.com.ar/index.php/nuevo-proyecto-de-ley-de-proteccion-de-datos-personales/39762)).

## Decisión

1. **Datos reales fuera del repositorio.**
   - Las planillas, exportaciones y backups van en `datos/`, que está en `.gitignore`, junto con los formatos de planilla (`*.xlsx`, `*.xls`) y de backup.
   - Los datos de prueba del repositorio son ficticios.
2. **Secretos fuera del código.**
   - Las claves van en `.env` (ignorado) o en la configuración de Cloudflare y Supabase.
   - El repositorio puede tener un `.env.example` con los nombres de las variables, nunca con los valores.
3. **Mínimo privilegio con RLS.**
   - Ninguna tabla se usa sin RLS activado y políticas escritas.
   - Cada rol ve y modifica solo lo que necesita (roles de la [Etapa 0](../plan-etapa-0.md#05--usuarios-roles-y-permisos)).
4. **Claves de Supabase:** la publicable en el navegador; la secreta solo en scripts y servidores ([ADR-011](ADR-011-supabase.md)).
5. **Ambientes separados.** Cuando la aplicación maneje datos reales, el desarrollo y las pruebas se hacen sobre una base distinta de la de producción.
6. **Backups probados.**
   - Un backup cuenta recién cuando se restauró con éxito al menos una vez.
   - La frecuencia y la retención se definen con la decisión D3.
7. **Repositorio privado** (decisión D2, recomendada). Cuando el sitio deje GitHub Pages (Etapa 1), el repositorio `platform` pasa a privado, antes de subir el esquema o la aplicación.
8. **Normativa.** Antes de guardar datos personales reales:
   - revisar el estado de la ley;
   - escribir el texto de privacidad del sitio;
   - consultar a un profesional sobre las obligaciones que correspondan (por ejemplo, si hay que inscribir la base ante la Agencia de Acceso a la Información Pública).

## Consecuencias

- Hay que mirar `git status` antes de cada commit. Si algo sensible se sube por error, borrarlo después no alcanza: hay que cambiar la clave y limpiar el historial ([flujo-git.md](../flujo-git.md)).
- **Repositorio privado:**
  - el código deja de servir como portfolio público;
  - se pierde GitHub Pages, que para entonces ya no se usa;
  - si en el futuro se quiere mostrar el sitio como portfolio, se puede publicar una copia solo de `web/`.
- Cada módulo nuevo de la aplicación suma políticas RLS y pruebas de acceso antes de habilitarse.

## Revisar cuando

- Se sumen colaboradores externos al equipo.
- Se apruebe una ley nueva de datos personales.
- Se agreguen datos más sensibles que los previstos, como datos bancarios o de salud.
