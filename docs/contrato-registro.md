# Contrato del registro · versión 1

Actualizado: 7/12/2026

Un **registro** es lo que se genera cada vez que alguien completa el formulario del sitio. Este contrato fija qué campos tiene y qué reglas cumple. Las reglas, en código, están en `web/js/contract.js`: si cambia una, se cambia en los dos lugares.

En la Etapa 2, cada registro se guarda como una fila de la tabla `inquiries` (consultas) de la base de datos. Al final de este documento está la propuesta de esa tabla.

## Campos que completa la persona

| Campo | Qué es | Tipo | Obligatorio | Regla | Ejemplo |
|---|---|---|---|---|---|
| `name` | Nombre | texto | Sí | Sin espacios sobrantes; máximo 80 caracteres | `"Ana"` |
| `email` | Email | texto | Sí | Formato `algo@algo.algo`, sin espacios; máximo 254; se guarda en minúsculas | `"ana@mail.com"` |
| `industry` | Rubro | código | Sí | Uno de los códigos de la tabla de rubros | `"gastronomy"` |
| `question` | ¿Qué te gustaría entender de tus datos? | texto | No | Máximo 500 caracteres; si viene vacío se guarda `null` | `"Qué días vendo más"` |
| `consent` | Acepta que Vixel Media use sus datos para contactarla | sí/no | Sí | Tiene que ser `true` | `true` |

## Campos automáticos

| Campo | Qué es | De dónde sale | Ejemplo |
|---|---|---|---|
| `id` | Identificador único del registro | `crypto.randomUUID()` | `"3f1c…-9a2e"` |
| `created_at` | Fecha y hora del envío, en UTC | `new Date().toISOString()` | `"2026-12-04T07:50:00.000Z"` |
| `contract_version` | Versión de este contrato | `CONTRACT_VERSION` | `1` |
| `consent_version` | Versión del texto de privacidad aceptado | `CONSENT_VERSION` | `"borrador-0"` |
| `utm_source` | Origen del link | URL (`?utm_source=`) o `null` | `"tiktok"` |
| `utm_medium` | Tipo de canal | URL o `null` | `"social"` |
| `utm_campaign` | Campaña | URL o `null` | `"exp1"` |
| `utm_content` | Pieza puntual | URL o `null` | `"V0003"` |

- **UTM:** etiquetas que se agregan al link para saber de dónde vino la persona. Ej.: `…/platform/?utm_source=tiktok&utm_content=V0003` dice que el registro llegó desde el video V0003 de TikTok.
- **UTC:** la hora universal, sin zona horaria. Buenos Aires está 3 horas atrás, así que 07:50 UTC son las 04:50 en Argentina.

## Rubros

| Código | Se muestra como |
|---|---|
| `gastronomy` | Gastronomía |
| `retail` | Comercio |
| `professional_services` | Servicios profesionales |
| `health_beauty` | Salud y estética |
| `ecommerce` | Tienda online |
| `education` | Educación |
| `art` | Arte |
| `software` | Software |
| `data` | Datos |
| `other` | Otro |

Se guarda el código (en inglés, sin tildes) y no el texto: si mañana "Comercio" pasa a llamarse "Comercio minorista", los registros viejos siguen siendo comparables.

## Ejemplo de registro completo

```json
{
  "id": "3f1c2b7e-8d4a-4c1e-9b2f-5a6d7e8f9a2e",
  "created_at": "2026-12-04T07:50:00.000Z",
  "contract_version": 1,
  "name": "Ana",
  "email": "ana@mail.com",
  "industry": "gastronomy",
  "question": "Qué días vendo más",
  "consent": true,
  "consent_version": "borrador-0",
  "utm_source": "tiktok",
  "utm_medium": null,
  "utm_campaign": null,
  "utm_content": "V0003"
}
```

## Cómo se cambia este contrato

- **Agregar un campo opcional** o un rubro nuevo: es compatible; no cambia la versión.
- **Renombrar, borrar o volver obligatorio un campo:** rompe la comparación con registros viejos. Sube `CONTRACT_VERSION` y se anota en un ADR.
- **Cambiar el texto de privacidad:** sube `CONSENT_VERSION` (ej.: `"2027-03"`).

## Etapa 2: de contrato a tabla

**Propuesta, a validar en la Etapa 2.** El contrato se convierte en la tabla `inquiries` de PostgreSQL. Las reglas se repiten en la base, porque la validación del navegador se puede saltear ([documento 01, sección 8](proyecto/01-descripcion-y-alcance.md#8-requisitos-no-funcionales)).

```sql
-- supabase/migrations/AAAAMMDDHHMMSS_create_inquiries.sql (propuesta)
create table public.inquiries (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),   -- la pone la base, no el navegador
  contract_version smallint not null,
  name             text not null check (char_length(name) between 1 and 80),
  email            text not null check (char_length(email) <= 254 and email = lower(email)),
  industry         text not null check (industry in (
                     'gastronomy', 'retail', 'professional_services', 'health_beauty',
                     'ecommerce', 'education', 'art', 'software', 'data', 'other')),
  question         text check (char_length(question) <= 500),
  consent          boolean not null check (consent),      -- sin consentimiento no se guarda
  consent_version  text not null,
  utm_source       text,
  utm_medium       text,
  utm_campaign     text,
  utm_content      text
);

-- Seguridad: el sitio solo puede INSERTAR. Nadie puede leer consultas desde el navegador.
alter table public.inquiries enable row level security;

create policy "el sitio puede registrar consultas"
  on public.inquiries for insert
  to anon
  with check (true);
```

Qué cambia respecto del registro del navegador:

- **`id` y `created_at` los pone la base.** El navegador puede seguir mandando su `id` (sirve para no duplicar un envío repetido), pero la fecha oficial es la del servidor.
- **Sin permiso de lectura para `anon`.** El formulario inserta con la clave publicable y no recibe la fila de vuelta. Por eso el adaptador de Supabase no tiene que pedir `select` después del `insert`.
- **Las consultas se leen desde la aplicación privada** (Etapa 3), con un usuario autenticado y una política de lectura para el titular.
- **Spam:** un formulario público recibe envíos automáticos. Antes de conectarlo conviene evaluar una verificación anti-robots (por ejemplo, Cloudflare Turnstile) o un límite de envíos.

