/* Quiénes somos / About us page texts (layout: src/components/pages/AboutPage.astro).
   Spanish: literal text of PCA's specification (December 2026).
   Only the partners' names: no job titles, portraits or careers until PCA approves them. */

const es = {
  title: 'Quiénes somos',
  description:
    'Peydró Capital Alliance trabaja con ecosistemas existentes y desarrolla alianzas profesionales para facilitar acceso a conocimiento, orientación y recursos especializados.',
  hero: {
    eyebrow: 'Quiénes somos',
    title: 'Una empresa dedicada a <span class="serif-em">conectar capacidades</span> y aportar soluciones.',
    lead: 'Peydró Capital Alliance trabaja con ecosistemas existentes y desarrolla alianzas profesionales para facilitar acceso a conocimiento, orientación y recursos especializados.',
    visual: ['PCA', 'Capital', 'Alliance'],
  },
  essence: {
    eyebrow: 'Nuestra razón de ser',
    title: 'La utilidad de conectar a <span class="serif-em">las personas adecuadas.</span>',
    items: [
      { eyebrow: 'Valor práctico', title: 'Propósito', text: 'Contribuir a que empresas, negocios y comunidades encuentren apoyo profesional útil.' },
      { eyebrow: 'Coordinación', title: 'Misión', text: 'Facilitar asesoramiento, recursos y colaboraciones adaptados a necesidades concretas.' },
      { eyebrow: 'Relaciones duraderas', title: 'Visión', text: 'Consolidar relaciones profesionales basadas en confianza, utilidad y capacidad de respuesta.' },
    ],
  },
  process: {
    eyebrow: 'Nuestra forma de actuar',
    title: 'Escuchamos. Coordinamos. <span class="serif-em">Acompañamos.</span>',
  },
  organisation: {
    eyebrow: 'Organización',
    title: 'Un proyecto impulsado <span class="serif-em">por sus socios.</span>',
    text: '<strong>Irene Peydró</strong> y <strong>Daniel Sabido</strong> impulsan la actividad de PCA, coordinando sus líneas de colaboración y una red de especialistas profesionales.',
    note: 'Nuestra forma de trabajar se apoya en la coordinación, el respeto profesional y la atención a cada colaboración.',
  },
  cta: {
    title: '¿Hablamos de una posible colaboración?',
    text: 'Estudiaremos cómo podemos trabajar juntos.',
    button: 'Contactar',
  },
};

const en: typeof es = {
  title: 'About us',
  description:
    'Peydró Capital Alliance works with existing ecosystems and develops professional alliances to make specialised knowledge, guidance and resources easier to reach.',
  hero: {
    eyebrow: 'About us',
    title: 'A company dedicated to <span class="serif-em">connecting capabilities</span> and providing solutions.',
    lead: 'Peydró Capital Alliance works with existing ecosystems and develops professional alliances to make specialised knowledge, guidance and resources easier to reach.',
    visual: ['PCA', 'Capital', 'Alliance'],
  },
  essence: {
    eyebrow: 'Why we exist',
    title: 'The value of connecting <span class="serif-em">the right people.</span>',
    items: [
      { eyebrow: 'Practical value', title: 'Purpose', text: 'To help companies, businesses and communities find useful professional support.' },
      { eyebrow: 'Coordination', title: 'Mission', text: 'To provide advice, resources and collaborations adapted to specific needs.' },
      { eyebrow: 'Lasting relationships', title: 'Vision', text: 'To build lasting professional relationships based on trust, usefulness and responsiveness.' },
    ],
  },
  process: {
    eyebrow: 'How we act',
    title: 'We listen. We coordinate. <span class="serif-em">We support.</span>',
  },
  organisation: {
    eyebrow: 'Organisation',
    title: 'A project driven <span class="serif-em">by its partners.</span>',
    text: "<strong>Irene Peydró</strong> and <strong>Daniel Sabido</strong> drive PCA's activity, coordinating its lines of collaboration and a network of professional specialists.",
    note: 'The way we work rests on coordination, professional respect and care for each collaboration.',
  },
  cta: {
    title: 'Shall we talk about a possible collaboration?',
    text: 'We will look at how we can work together.',
    button: 'Get in touch',
  },
};

export const about = { es, en };
