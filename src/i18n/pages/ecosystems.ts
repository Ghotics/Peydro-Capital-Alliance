/* Ecosistemas / Ecosystems page texts (layout: src/components/pages/EcosystemsPage.astro).
   Spanish: literal text of PCA's specification (December 2026).
   Home Office is "en desarrollo" and the personal line is "futuro": never present them as running services. */

const es = {
  title: 'Ecosistemas',
  description:
    'Business Office para entornos empresariales y Home Office, en desarrollo, para comunidades residenciales: conocimiento, orientación y soluciones profesionales.',
  hero: {
    eyebrow: 'Ecosistemas',
    title: 'Nos incorporamos a entornos <span class="serif-em">que ya existen.</span>',
    lead: 'Facilitamos conocimiento, orientación y soluciones profesionales a empresas, comunidades y personas, respetando la identidad y las necesidades de cada ecosistema.',
    visual: ['Ecosistemas', 'existentes'],
  },
  models: {
    eyebrow: 'Modelos de integración',
    title: 'Un enfoque adaptado <span class="serif-em">a cada entorno.</span>',
    businessOffice: {
      art: ['Business', 'Office'],
      eyebrow: 'Implantación activa: Renta 92',
      title: 'Ecosistemas empresariales · Business Office',
      text: 'Un servicio de asesoramiento profesional gratuito, sin compromiso y a demanda. Los usuarios pueden enviar consultas y solicitar reuniones con especialistas de distintas áreas.',
      advice: 'Solicitar asesoramiento',
      meeting: 'Solicitar reunión',
    },
    homeOffice: {
      art: ['Home', 'Office'],
      eyebrow: 'Modelo en desarrollo',
      title: 'Ecosistemas residenciales · Home Office',
      text: 'Una propuesta de atención y orientación para residentes de comunidades y urbanizaciones, acercando servicios profesionales útiles al entorno cotidiano.',
      link: 'Proponer una comunidad',
    },
    personal: {
      art: ['Futuro'],
      eyebrow: 'Línea de desarrollo futuro',
      title: 'Ecosistemas personales y patrimoniales',
      text: 'Exploramos fórmulas de coordinación especializada para necesidades personales, familiares y patrimoniales. Actualmente no constituye un servicio implantado.',
      link: 'Contactar con PCA',
    },
  },
  process: {
    eyebrow: 'Nuestro método',
    title: 'Cómo <span class="serif-em">nos integramos</span>',
  },
  cta: {
    title: '¿Quieres acercar este modelo a tu comunidad?',
    text: 'Estudiamos propuestas de integración en entornos existentes.',
    button: 'Solicitar reunión',
  },
};

const en: typeof es = {
  title: 'Ecosystems',
  description:
    'Business Office for business environments and Home Office, in development, for residential communities: knowledge, guidance and professional solutions.',
  hero: {
    eyebrow: 'Ecosystems',
    title: 'We join environments <span class="serif-em">that already exist.</span>',
    lead: 'We bring knowledge, guidance and professional solutions to companies, communities and people, respecting the identity and needs of each ecosystem.',
    visual: ['Existing', 'ecosystems'],
  },
  models: {
    eyebrow: 'Integration models',
    title: 'An approach adapted <span class="serif-em">to each environment.</span>',
    businessOffice: {
      art: ['Business', 'Office'],
      eyebrow: 'Up and running: Renta 92',
      title: 'Business ecosystems · Business Office',
      text: 'A professional advice service that is free, with no obligation and on demand. Users can send enquiries and request meetings with specialists in different areas.',
      advice: 'Request advice (in Spanish)',
      meeting: 'Request a meeting',
    },
    homeOffice: {
      art: ['Home', 'Office'],
      eyebrow: 'Model in development',
      title: 'Residential ecosystems · Home Office',
      text: 'A service and guidance proposal for residents of communities and residential developments, bringing useful professional services closer to everyday life.',
      link: 'Propose a community',
    },
    personal: {
      art: ['Future'],
      eyebrow: 'Future line of development',
      title: 'Personal and wealth ecosystems',
      text: 'We are exploring forms of specialised coordination for personal, family and wealth needs. It is not currently an established service.',
      link: 'Contact PCA',
    },
  },
  process: {
    eyebrow: 'Our method',
    title: 'How <span class="serif-em">we integrate</span>',
  },
  cta: {
    title: 'Would you like to bring this model to your community?',
    text: 'We study proposals for integration in existing environments.',
    button: 'Request a meeting',
  },
};

export const ecosystems = { es, en };
