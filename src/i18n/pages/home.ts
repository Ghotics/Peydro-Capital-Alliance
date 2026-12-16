/* Inicio / Home page texts (layout: src/components/pages/HomePage.astro).
   Spanish: literal text of PCA's specification (December 2026). Texts with <span>/<em> tags are inserted as HTML.
   The English object must have the same keys. */

const es = {
  description:
    'Nos integramos en ecosistemas ya existentes para aportar asesoramiento, conocimiento y soluciones que ayuden a empresas, profesionales y residentes.',
  hero: {
    eyebrow: 'Peydró Capital Alliance',
    /* each entry is one line of the big headline */
    titleLines: ['Conectamos', 'capacidades.', 'Impulsamos', '<em class="serif-em">oportunidades.</em>'],
    lead: 'Nos integramos en ecosistemas ya existentes para aportar asesoramiento, conocimiento y soluciones que ayuden a empresas, profesionales y residentes a resolver necesidades y aprovechar oportunidades.',
    note: 'También desarrollamos alianzas individuales con negocios y organizaciones a través de GIZA.',
    ecosystems: 'Explorar ecosistemas',
    giza: 'Conocer GIZA',
    visual: ['Personas', '+', 'Capacidades', '+', 'Oportunidades'],
  },
  lines: {
    eyebrow: 'Nuestras líneas de actuación',
    title: 'Distintas formas de <span class="serif-em">aportar valor.</span>',
    businessOffice: {
      art: 'Empresas',
      eyebrow: 'Ecosistemas empresariales',
      title: 'Business Office',
      text: 'Asesoramiento profesional siempre gratuito y sin compromiso para empresas, autónomos y personas vinculadas a un entorno empresarial.',
      link: 'Conocer Business Office',
    },
    homeOffice: {
      art: 'Hogares',
      eyebrow: 'Ecosistemas residenciales · En desarrollo',
      title: 'Home Office',
      text: 'Un modelo de orientación y acceso a profesionales pensado para comunidades y urbanizaciones.',
      link: 'Conocer Home Office',
    },
    giza: {
      art: 'Alianzas',
      eyebrow: 'Alianzas individuales',
      title: 'GIZA',
      text: 'Colaboraciones a medida con negocios, profesionales y organizaciones, sin necesidad de implantar un ecosistema.',
      link: 'Explorar GIZA',
    },
  },
  process: {
    eyebrow: 'Cómo trabajamos',
    title: 'Nos integramos. Escuchamos. <span class="serif-em">Conectamos.</span>',
  },
  cta: {
    title: '¿Representas una empresa, comunidad u organización?',
    text: 'Cuéntanos qué estás construyendo y estudiemos una colaboración.',
    button: 'Solicitar reunión',
  },
};

const en: typeof es = {
  description:
    'We become part of existing ecosystems to bring advice, knowledge and solutions that help companies, professionals and residents.',
  hero: {
    eyebrow: 'Peydró Capital Alliance',
    titleLines: ['We connect', 'capabilities.', 'We drive', '<em class="serif-em">opportunities.</em>'],
    lead: 'We become part of existing ecosystems to bring advice, knowledge and solutions that help companies, professionals and residents meet their needs and make the most of opportunities.',
    note: 'We also develop individual alliances with businesses and organisations through GIZA.',
    ecosystems: 'Explore ecosystems',
    giza: 'Discover GIZA',
    visual: ['People', '+', 'Capabilities', '+', 'Opportunities'],
  },
  lines: {
    eyebrow: 'Our lines of work',
    title: 'Different ways of <span class="serif-em">adding value.</span>',
    businessOffice: {
      art: 'Companies',
      eyebrow: 'Business ecosystems',
      title: 'Business Office',
      text: 'Professional advice, always free and with no obligation, for companies, self-employed professionals and people linked to a business environment.',
      link: 'Discover Business Office',
    },
    homeOffice: {
      art: 'Homes',
      eyebrow: 'Residential ecosystems · In development',
      title: 'Home Office',
      text: 'A model of guidance and access to professionals designed for residential communities and developments.',
      link: 'Discover Home Office',
    },
    giza: {
      art: 'Alliances',
      eyebrow: 'Individual alliances',
      title: 'GIZA',
      text: 'Tailor-made collaborations with businesses, professionals and organisations, with no need to set up an ecosystem.',
      link: 'Explore GIZA',
    },
  },
  process: {
    eyebrow: 'How we work',
    title: 'We integrate. We listen. <span class="serif-em">We connect.</span>',
  },
  cta: {
    title: 'Do you represent a company, community or organisation?',
    text: "Tell us what you are building and let's explore a collaboration.",
    button: 'Request a meeting',
  },
};

export const home = { es, en };
