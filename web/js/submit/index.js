/*
  El "enchufe" del formulario.

  El resto del código importa submitRegistration desde ESTE archivo y no
  sabe a dónde van los datos. Para cambiar de destino se cambia solo la
  línea de abajo:

  - Etapa 1: adaptador local (muestra el registro en la consola).
  - Etapa 2: adaptador a planilla o a servidor propio (por decidir).
*/
export { submitRegistration } from "./submit-local.js";
