/* Texts shared by every page: menu, buttons, footer, palette switch.
   Page texts live in src/i18n/pages/<page>.ts. The English object must have the same keys as the Spanish one. */

const es = {
  siteDescription:
    'Nos integramos en ecosistemas ya existentes para aportar asesoramiento, conocimiento y soluciones a empresas, profesionales y residentes.',
  homeTitle: 'Conectamos capacidades. Impulsamos oportunidades.',
  skip: 'Saltar al contenido',
  nav: {
    home: 'Inicio',
    ecosystems: 'Ecosistemas',
    giza: 'GIZA',
    about: 'Quiénes somos',
    contact: 'Contacto',
  },
  mainNavLabel: 'Principal',
  menuLabel: 'Menú',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  /** The gold button of the top bar, on every page */
  meeting: 'Solicitar reunión',
  palette: 'Modo',
  language: 'Idioma',
  theme: {
    gold: 'Claro',
    dark: 'Oscuro',
    toDark: 'Cambiar a modo oscuro',
    toGold: 'Cambiar a modo claro',
  },
  keepScrolling: 'Sigue leyendo',
  footer: {
    tagline: 'Conectamos capacidades. Impulsamos oportunidades.',
    site: 'Navegación',
    legal: 'Legal',
    legalNotice: 'Aviso legal',
    privacy: 'Política de privacidad',
    cookies: 'Política de cookies',
    terms: 'Términos de uso',
    disclosures: 'Información regulatoria',
    toTop: 'Volver arriba ↑',
  },
};

const en: typeof es = {
  siteDescription:
    'We become part of existing ecosystems to bring advice, knowledge and solutions to companies, professionals and residents.',
  homeTitle: 'We connect capabilities. We drive opportunities.',
  skip: 'Skip to content',
  nav: {
    home: 'Home',
    ecosystems: 'Ecosystems',
    giza: 'GIZA',
    about: 'About us',
    contact: 'Contact',
  },
  mainNavLabel: 'Main',
  menuLabel: 'Menu',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  meeting: 'Request a meeting',
  palette: 'Mode',
  language: 'Language',
  theme: {
    gold: 'Light',
    dark: 'Dark',
    toDark: 'Switch to dark mode',
    toGold: 'Switch to light mode',
  },
  keepScrolling: 'Keep scrolling',
  footer: {
    tagline: 'We connect capabilities. We drive opportunities.',
    site: 'Navigation',
    legal: 'Legal',
    legalNotice: 'Legal notice',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
    terms: 'Terms of use',
    disclosures: 'Disclosures',
    toTop: 'Back to top ↑',
  },
};

export const ui = { es, en };
