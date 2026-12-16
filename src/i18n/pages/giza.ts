/* GIZA page texts (layout: src/components/pages/GizaPage.astro).
   Spanish: literal text of PCA's specification (December 2026).
   GIZA is a line of individual alliances, not an ecosystem. Don't publish partners' names, photos or conditions
   until PCA has their written permission.
   Irene's form, which used to live at this address, is now src/i18n/pages/planning.ts. */

const es = {
  title: 'GIZA · Alianzas individuales',
  description:
    'GIZA reúne los acuerdos individuales de PCA con negocios, profesionales y organizaciones: colaboraciones construidas a medida.',
  hero: {
    eyebrow: 'GIZA · Alianzas individuales',
    title: 'Colaboraciones <span class="serif-em">construidas a medida.</span>',
    lead: 'GIZA reúne los acuerdos individuales de PCA con negocios, profesionales y organizaciones. Cada alianza se diseña para aportar utilidad real, complementar capacidades y crear valor compartido, sin implantar un ecosistema completo.',
    visual: ['GIZA', 'Alianzas'],
  },
  kinds: {
    eyebrow: 'Modalidades',
    title: 'Distintos negocios. <span class="serif-em">Colaboraciones propias.</span>',
    link: 'Explorar colaboración',
    items: [
      {
        art: 'Comercio',
        eyebrow: 'Comercio y servicios',
        title: 'Negocios locales',
        text: 'Acuerdos personalizados con establecimientos y negocios para desarrollar iniciativas de utilidad para su actividad y sus clientes.',
      },
      {
        art: 'Expertos',
        eyebrow: 'Alianzas profesionales',
        title: 'Profesionales y especialistas',
        text: 'Colaboraciones con profesionales cuyas capacidades complementen las de PCA, con reglas claras y respeto a cada relación.',
      },
      {
        art: 'Redes',
        eyebrow: 'Colaboraciones institucionales',
        title: 'Organizaciones y comunidades',
        text: 'Iniciativas conjuntas con asociaciones, foros y organizaciones para acercar recursos o beneficios a sus participantes.',
      },
    ],
  },
  process: {
    eyebrow: 'Cómo funciona',
    title: 'Cada alianza empieza por <span class="serif-em">comprender su contexto.</span>',
    steps: [
      { title: 'Escuchamos', text: 'Conocemos al negocio, su actividad y sus necesidades.' },
      { title: 'Definimos', text: 'Acordamos el alcance de una colaboración a medida.' },
      { title: 'Coordinamos', text: 'Organizamos los recursos y las acciones acordadas.' },
      { title: 'Evaluamos', text: 'Revisamos su utilidad y posibles mejoras.' },
    ],
  },
  fields: {
    eyebrow: 'Ámbitos de colaboración',
    title: 'Comercio, servicios <span class="serif-em">y organizaciones.</span>',
    text: 'Desarrollamos iniciativas adaptadas al contexto de cada negocio, organización y profesional.',
  },
  cta: {
    title: '¿Quieres explorar una alianza con PCA?',
    text: 'Hablemos de tu negocio y de las posibilidades de colaboración.',
    button: 'Solicitar reunión',
  },
};

const en: typeof es = {
  title: 'GIZA · Individual alliances',
  description:
    "GIZA brings together PCA's individual agreements with businesses, professionals and organisations: tailor-made collaborations.",
  hero: {
    eyebrow: 'GIZA · Individual alliances',
    title: 'Collaborations <span class="serif-em">made to measure.</span>',
    lead: "GIZA brings together PCA's individual agreements with businesses, professionals and organisations. Each alliance is designed to be genuinely useful, complement capabilities and create shared value, without setting up a full ecosystem.",
    visual: ['GIZA', 'Alliances'],
  },
  kinds: {
    eyebrow: 'Types of alliance',
    title: 'Different businesses. <span class="serif-em">Their own collaborations.</span>',
    link: 'Explore a collaboration',
    items: [
      {
        art: 'Retail',
        eyebrow: 'Retail and services',
        title: 'Local businesses',
        text: 'Personalised agreements with shops and businesses to develop initiatives that are useful for their activity and their customers.',
      },
      {
        art: 'Experts',
        eyebrow: 'Professional alliances',
        title: 'Professionals and specialists',
        text: "Collaborations with professionals whose capabilities complement PCA's, with clear rules and respect for each relationship.",
      },
      {
        art: 'Networks',
        eyebrow: 'Institutional collaborations',
        title: 'Organisations and communities',
        text: 'Joint initiatives with associations, forums and organisations to bring resources or benefits to their participants.',
      },
    ],
  },
  process: {
    eyebrow: 'How it works',
    title: 'Every alliance starts by <span class="serif-em">understanding its context.</span>',
    steps: [
      { title: 'We listen', text: 'We get to know the business, its activity and its needs.' },
      { title: 'We define', text: 'We agree the scope of a tailor-made collaboration.' },
      { title: 'We coordinate', text: 'We organise the resources and the agreed actions.' },
      { title: 'We evaluate', text: 'We review how useful it is and what could be improved.' },
    ],
  },
  fields: {
    eyebrow: 'Areas of collaboration',
    title: 'Retail, services <span class="serif-em">and organisations.</span>',
    text: 'We develop initiatives adapted to the context of each business, organisation and professional.',
  },
  cta: {
    title: 'Would you like to explore an alliance with PCA?',
    text: "Let's talk about your business and the possibilities for collaboration.",
    button: 'Request a meeting',
  },
};

export const giza = { es, en };
