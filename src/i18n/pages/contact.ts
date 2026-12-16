/* Contacto / Contact page texts (layout: src/components/pages/ContactPage.astro).
   Spanish: literal text of PCA's specification (December 2026).
   The fields of the form (labels, errors, confirmation) are in src/i18n/forms.ts → inquiry. */

const es = {
  title: 'Contacto',
  description: 'Consultas institucionales, propuestas de colaboración y solicitudes para integrar Business Office o Home Office en nuevos entornos.',
  hero: {
    eyebrow: 'Contacto',
    title: 'Cuéntanos qué <span class="serif-em">necesitas explorar.</span>',
    lead: 'Estamos disponibles para recibir consultas institucionales, propuestas de colaboración y solicitudes para integrar Business Office o Home Office en nuevos entornos.',
    visual: ['Conversemos'],
  },
  reasons: {
    eyebrow: 'Elige el motivo',
    title: 'Una vía de contacto <span class="serif-em">para cada propuesta.</span>',
    ecosystems: {
      art: 'Ecosistemas',
      eyebrow: 'Business Office y Home Office',
      title: 'Ecosistemas',
      text: 'Propuestas para centros de negocios, comunidades profesionales o residenciales.',
      link: 'Enviar propuesta',
    },
    giza: {
      art: 'GIZA',
      eyebrow: 'Colaboraciones individuales',
      title: 'GIZA',
      text: 'Alianzas con negocios locales, organizaciones y especialistas.',
      link: 'Enviar propuesta',
    },
    general: {
      art: 'Contacto',
      eyebrow: 'Contacto corporativo',
      title: 'Consulta general',
      text: 'Otras cuestiones o propuestas relacionadas con PCA.',
      link: 'Enviar consulta',
    },
  },
  form: {
    title: 'Envíanos <span class="serif-em">un mensaje.</span>',
    text: 'Este formulario es para contactar con PCA. Si ya formas parte de un Business Office y quieres asesoramiento gratuito, utiliza la plataforma de reservas específica de tu ecosistema.',
    tag: 'No es una reserva de asesoramiento',
    advice: 'Solicitar asesoramiento',
  },
};

const en: typeof es = {
  title: 'Contact',
  description: 'Institutional enquiries, collaboration proposals and requests to bring Business Office or Home Office to new environments.',
  hero: {
    eyebrow: 'Contact',
    title: 'Tell us what <span class="serif-em">you want to explore.</span>',
    lead: 'We are available for institutional enquiries, collaboration proposals and requests to bring Business Office or Home Office to new environments.',
    visual: ["Let's talk"],
  },
  reasons: {
    eyebrow: 'Choose the reason',
    title: 'A way to contact us <span class="serif-em">for every proposal.</span>',
    ecosystems: {
      art: 'Ecosystems',
      eyebrow: 'Business Office and Home Office',
      title: 'Ecosystems',
      text: 'Proposals for business centres and for professional or residential communities.',
      link: 'Send a proposal',
    },
    giza: {
      art: 'GIZA',
      eyebrow: 'Individual collaborations',
      title: 'GIZA',
      text: 'Alliances with local businesses, organisations and specialists.',
      link: 'Send a proposal',
    },
    general: {
      art: 'Contact',
      eyebrow: 'Corporate contact',
      title: 'General enquiry',
      text: 'Other questions or proposals related to PCA.',
      link: 'Send an enquiry',
    },
  },
  form: {
    title: 'Send us <span class="serif-em">a message.</span>',
    text: 'This form is for contacting PCA. If you already belong to a Business Office and want free advice, use the booking platform of your own ecosystem.',
    tag: 'This does not book an advice session',
    advice: 'Request advice (in Spanish)',
  },
};

export const contact = { es, en };
