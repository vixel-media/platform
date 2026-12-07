# ADR-003 · Contrato de datos y adaptador de envío

- Estado: Aceptada
- Fecha: 2026-12-04

## Contexto

El destino de los registros va a cambiar: hoy ninguno, en la etapa 2 una planilla o un servidor, en la etapa 3 una base de datos propia. Si el formulario supiera a dónde manda los datos, cada cambio de destino obligaría a reescribirlo.

## Decisión

1. Un **contrato de datos** fija los campos del registro y sus reglas: `web/js/contract.js` (código) y `docs/contrato-registro.md` (explicación).
2. El formulario llama siempre a `submitRegistration(record)`, importada desde `web/js/submit/index.js`. Ese archivo es el "enchufe": elige qué **adaptador** responde.
3. Todo adaptador cumple lo mismo: recibe un registro completo y devuelve `{ ok: true }` o `{ ok: false, error }`, sin dejar escapar errores.

## Consecuencias

- Cambiar de destino es escribir un adaptador nuevo y cambiar una línea de `submit/index.js`.
- Las columnas de la planilla y las tablas de la base de datos salen del contrato, así los datos de todas las etapas son comparables.
- Cambiar un campo exige actualizar dos archivos (código y documento). Es el precio de tener las reglas explicadas.

## Revisar cuando

Exista un servidor propio: ahí el contrato también se valida del lado del servidor, porque la validación del navegador se puede saltear.
