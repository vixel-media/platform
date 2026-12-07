/*
  Adaptador de envío — etapa 1 (local).
  No manda nada a ningún lado: muestra el registro en la consola del
  navegador (F12 → pestaña "Consola") para comprobar que el contrato funciona.

  CONTRATO DE TODO ADAPTADOR (el de la etapa 2 va a cumplir lo mismo):
  - Recibe: un registro completo (ver docs/contrato-registro.md).
  - Devuelve: una promesa que termina en { ok: true }
              o en { ok: false, error: "mensaje para mostrar" }.
  - Nunca deja escapar un error: si algo falla, lo atrapa y devuelve ok: false.

  ------------------------------------------------------------------
  TAREA 3 (tuya). Consigna completa en docs/plan-etapa-1.md.

  1. Mostrá el registro en la consola de forma legible
     (probá console.table o console.info).
  2. Simulá la espera de un envío real: esperá unos 600 ms antes de responder.
     Pista: new Promise((resolve) => setTimeout(resolve, 600))
  3. Devolvé { ok: true }.
  4. Envolvé todo en try/catch y, si algo falla, devolvé
     { ok: false, error: "No pudimos enviar el formulario. Probá de nuevo." }.

  Mientras no esté hecha, la función responde con un error a propósito.
  ------------------------------------------------------------------
*/

export async function submitRegistration(record) {
  // TODO (Tarea 3): reemplazá estas líneas por tu implementación.
  console.warn("Adaptador local sin implementar (Tarea 3).", record);
  return { ok: false, error: "El envío todavía no está implementado (Tarea 3)." };
}
