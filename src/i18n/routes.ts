/* The address of every translated page in each language.
   The ES / EN switch uses this to jump to the same page in the other language.
   Adding a page: add it here, create src/pages/<es-path>.astro and src/pages/en/<en-path>.astro. */
import type { Lang } from './config';

export const routes = {
  home: { es: '/', en: '/en' },
  ecosystems: { es: '/ecosistemas', en: '/en/ecosystems' },
  giza: { es: '/giza', en: '/en/giza' }, // GIZA = individual alliances (until Dec 2026 this address was the form below)
  about: { es: '/quienes-somos', en: '/en/about' },
  contact: { es: '/contacto', en: '/en/contact' },
  meeting: { es: '/solicitar-reunion', en: '/en/request-meeting' }, // every "Solicitar reunión" button
  /* not in the menu */
  planning: { es: '/planificacion-financiera', en: '/en/financial-planning' }, // Irene's form, reached through the GIZA campaign links
  privacy: { es: '/privacidad', en: '/en/privacy' },
  legalNotice: { es: '/aviso-legal', en: '/en/legal-notice' },
  terms: { es: '/terminos', en: '/en/terms' },
  disclosures: { es: '/informacion-regulatoria', en: '/en/disclosures' },
  notFound: { es: '/404', en: '/en/not-found' }, // see src/pages/404.astro
} satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof routes;

/** Pages in the top bar, the phone / tablet menu and the footer (labels in src/i18n/ui.ts → nav). */
export const mainNav = ['home', 'ecosystems', 'giza', 'about', 'contact'] as const satisfies readonly PageKey[];

/** Addresses printed on QR codes and used in campaign links: the CRM builds them as  <site><address>?c=<code>
    (FORM_PATH in src/lib/site.ts of the CRM repo). They must work for good, whatever happens to the pages:
    if a form moves, keep a page here that sends visitors on with their code, as GizaPage.astro does.
    scripts/check-build.mjs stops the build when one is missing or doesn't lead to its form. */
export const campaignEntry = {
  giza: '/giza/',
  business_office: '/asesoramiento/',
  quick: '/contacto-rapido/',
} as const;

/** Free advice for the users of a Business Office: its own circuit, Spanish only (src/pages/asesoramiento/). */
export const advicePath = '/asesoramiento';

/** Path of a page in a language, e.g. pathFor('about', 'en') → '/en/about'. Wrap it in url() for links. */
export function pathFor(page: PageKey, lang: Lang): string {
  return routes[page][lang];
}
