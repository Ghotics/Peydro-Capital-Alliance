/* Solicitar reunión / Request a meeting page texts (layout: src/components/pages/MeetingPage.astro).
   Spanish: literal text of PCA's specification (December 2026).
   It is a request, not a booking: don't promise a date or a time unless a real calendar is connected. */

const es = {
  title: 'Solicitar reunión',
  description: 'Solicita una reunión institucional con PCA para estudiar una implantación de Business Office o Home Office, o una colaboración GIZA.',
  hero: {
    eyebrow: 'Solicitar reunión',
    title: 'Hablemos de tu <span class="serif-em">organización o proyecto.</span>',
    lead: 'Si quieres estudiar una implantación de Business Office o Home Office, o explorar una colaboración GIZA, cuéntanos brevemente tu propuesta. PCA contactará contigo para coordinar una reunión.',
    visual: ['Reunión', 'institucional'],
  },
  purpose: {
    title: '¿Para qué es <span class="serif-em">esta reunión?</span>',
    items: [
      { title: 'Conocer tu entorno.', text: 'Entender su naturaleza y necesidades.' },
      { title: 'Explorar el encaje.', text: 'Valorar si nuestros modelos o colaboraciones pueden aportar utilidad.' },
      { title: 'Definir próximos pasos.', text: 'Concretar posibles acciones de común acuerdo.' },
    ],
    note: 'Esta es una solicitud de reunión institucional. No es el calendario de asesoramientos de Business Office ni garantiza una reserva instantánea.',
  },
  service: {
    eyebrow: 'Atención institucional',
    title: 'Una conversación <span class="serif-em">para valorar el encaje.</span>',
    text: 'Las reuniones se coordinan según disponibilidad y necesidades. El asesoramiento gratuito de los usuarios de Business Office sigue un circuito de reserva independiente.',
    advice: 'Solicitar asesoramiento',
  },
};

const en: typeof es = {
  title: 'Request a meeting',
  description: 'Request an institutional meeting with PCA to look at setting up Business Office or Home Office, or at a GIZA collaboration.',
  hero: {
    eyebrow: 'Request a meeting',
    title: "Let's talk about your <span class=\"serif-em\">organisation or project.</span>",
    lead: 'If you would like to look at setting up Business Office or Home Office, or explore a GIZA collaboration, tell us briefly about your proposal. PCA will contact you to arrange a meeting.',
    visual: ['Institutional', 'meeting'],
  },
  purpose: {
    title: 'What is <span class="serif-em">this meeting for?</span>',
    items: [
      { title: 'Getting to know your environment.', text: 'Understanding what it is like and what it needs.' },
      { title: 'Exploring the fit.', text: 'Assessing whether our models or collaborations can be useful.' },
      { title: 'Defining next steps.', text: 'Agreeing together on possible actions.' },
    ],
    note: 'This is a request for an institutional meeting. It is not the Business Office advice calendar and does not guarantee an instant booking.',
  },
  service: {
    eyebrow: 'Institutional contact',
    title: 'A conversation <span class="serif-em">to assess the fit.</span>',
    text: 'Meetings are arranged according to availability and needs. Free advice for Business Office users follows a separate booking process.',
    advice: 'Request advice (in Spanish)',
  },
};

export const meeting = { es, en };
