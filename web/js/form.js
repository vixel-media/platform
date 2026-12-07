/*
  Lógica del formulario de registro.

  Recorrido de un registro:
  formulario → buildRecord() → validate() → submitRegistration() → mensaje

  Este archivo no sabe a dónde van los datos: solo llama a
  submitRegistration(), que llega desde el "enchufe" (js/submit/index.js).

  ------------------------------------------------------------------
  TAREA 4 (tuya). Consigna completa en docs/plan-etapa-1.md.
  Completá las funciones marcadas con TODO, en este orden:
  readUtm → buildRecord → validate → showErrors → handleSubmit.
  renderIndustryOptions ya está hecha: usala como ejemplo de estilo.
  ------------------------------------------------------------------
*/

import { CONTRACT_VERSION, CONSENT_VERSION, FIELDS, INDUSTRIES, UTM_KEYS } from "./contract.js";
import { submitRegistration } from "./submit/index.js";

/**
 * EJEMPLO RESUELTO.
 * Llena la lista de rubros a partir del contrato, así las opciones se
 * escriben una sola vez (en contract.js) y no a mano en el HTML.
 */
function renderIndustryOptions(select) {
  for (const industry of INDUSTRIES) {
    const option = document.createElement("option");
    option.value = industry.value;
    option.textContent = industry.label;
    select.append(option);
  }
}

/**
 * TODO (Tarea 4, paso 1).
 * Lee las etiquetas UTM del link actual.
 * Ej.: con ?utm_source=tiktok devuelve
 * { utm_source: "tiktok", utm_medium: null, utm_campaign: null, utm_content: null }
 * Pista: new URLSearchParams(window.location.search) y UTM_KEYS.
 */
function readUtm() {
  return {};
}

/**
 * TODO (Tarea 4, paso 2).
 * Arma el registro completo con los datos del formulario y los campos
 * automáticos (ver docs/contrato-registro.md).
 * Pistas: new FormData(form), crypto.randomUUID(), new Date().toISOString(),
 * y el checkbox viene como "on" cuando está tildado.
 */
function buildRecord(form) {
  return {};
}

/**
 * TODO (Tarea 4, paso 3).
 * Revisa el registro contra las reglas de FIELDS.
 * Devuelve un objeto con un mensaje por cada campo con error, o {} si está todo bien.
 * Ej.: { email: "Revisá el formato del email." }
 */
function validate(record) {
  return {};
}

/**
 * TODO (Tarea 4, paso 4).
 * Muestra cada error debajo de su campo y marca el campo como inválido
 * (aria-invalid="true"). Los campos sin error quedan limpios.
 * Pista: el párrafo de error de cada campo tiene id "<campo>-error".
 */
function showErrors(form, errors) {}

/**
 * TODO (Tarea 4, paso 5).
 * Qué pasa al tocar "Enviar":
 * 1. Evitar que el navegador recargue la página.
 * 2. Armar el registro y validarlo. Si hay errores, mostrarlos y poner el
 *    foco en el primer campo con error.
 * 3. Si está todo bien: deshabilitar el botón, llamar a submitRegistration,
 *    y mostrar el resultado en el párrafo .form-status
 *    (data-state="success" o data-state="error").
 * 4. Si salió bien, vaciar el formulario. Siempre, volver a habilitar el botón.
 */
async function handleSubmit(event) {
  event.preventDefault();
  console.info("Tarea 4 pendiente: el formulario todavía no procesa el envío.");
}

/** Arranque: conecta el formulario cuando existe en la página. */
function init() {
  const form = document.querySelector("#registration-form");
  if (!form) return; // hasta la Tarea 2 no hay formulario

  const industrySelect = form.querySelector('select[name="industry"]');
  if (industrySelect) renderIndustryOptions(industrySelect);

  form.addEventListener("submit", handleSubmit);
}

init();
