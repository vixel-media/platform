/*
  Contrato de datos del registro — versión 1.

  Es la fuente única de las reglas del formulario: qué campos hay, cuáles
  son obligatorios y qué valores se aceptan. docs/contrato-registro.md lo
  explica en palabras. Si cambia una regla, se cambia acá y en ese documento.

  En la Etapa 2, la tabla inquiries de la base de datos (Supabase) sale de
  este contrato: mismas columnas y mismas reglas.
*/

export const CONTRACT_VERSION = 1;

// Versión del texto de privacidad que acepta la persona.
// "borrador-0" = todavía no hay texto legal (la página no es pública).
export const CONSENT_VERSION = "borrador-0";

export const INDUSTRIES = [
  { value: "gastronomy", label: "Gastronomía" },
  { value: "retail", label: "Comercio" },
  { value: "professional_services", label: "Servicios profesionales" },
  { value: "health_beauty", label: "Salud y estética" },
  { value: "ecommerce", label: "Tienda online" },
  { value: "education", label: "Educación" },
  { value: "art", label: "Arte" },
  { value: "software", label: "Software" },
  { value: "data", label: "Datos" },
  { value: "other", label: "Otro" },
];

// Campos que completa la persona.
export const FIELDS = {
  name: {
    label: "Nombre",
    required: true,
    maxLength: 80,
  },
  email: {
    label: "Email",
    required: true,
    maxLength: 254,
    // Chequeo simple: algo@algo.algo, sin espacios.
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  industry: {
    label: "Rubro",
    required: true,
    allowedValues: INDUSTRIES.map((industry) => industry.value),
  },
  question: {
    label: "¿Qué te gustaría entender de tus datos?",
    required: false,
    maxLength: 500,
  },
  consent: {
    label: "Consentimiento",
    required: true, // tiene que estar tildado
  },
};

// Etiquetas que pueden venir en el link (ej.: ?utm_source=tiktok&utm_content=V0003).
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
