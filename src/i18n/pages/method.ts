/* The four steps of PCA's common method, shown on Inicio, Ecosistemas and Quiénes somos.
   GIZA has its own four steps (src/i18n/pages/giza.ts). */

const es = [
  { title: 'Nos integramos', text: 'Colaboramos con un entorno o una organización ya existente.' },
  { title: 'Escuchamos', text: 'Identificamos las necesidades de sus integrantes.' },
  { title: 'Conectamos', text: 'Facilitamos el acceso a especialistas y soluciones adecuadas.' },
  { title: 'Acompañamos', text: 'Coordinamos la atención y revisamos oportunidades de mejora.' },
];

const en: typeof es = [
  { title: 'We integrate', text: 'We work with an existing environment or organisation.' },
  { title: 'We listen', text: 'We identify the needs of the people in it.' },
  { title: 'We connect', text: 'We make it easier to reach the right specialists and solutions.' },
  { title: 'We support', text: 'We coordinate the service and review opportunities to improve.' },
];

export const method = { es, en };
