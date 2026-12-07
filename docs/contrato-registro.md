# Contrato del registro · versión 1

Actualizado: 4/12/2026

Un **registro** es lo que se genera cada vez que alguien completa el formulario. Este contrato fija qué campos tiene y qué reglas cumple. Las reglas, en código, están en `web/js/contract.js`: si cambia una, se cambia en los dos lugares.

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
