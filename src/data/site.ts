/* Site-wide settings. Change the firm's name here and every page picks it up.
   Menu links and their labels are in src/i18n/routes.ts and src/i18n/ui.ts.
   No email or phone is shown on the site until PCA validates one (spec of December 2026). */

export const site = {
  name: 'Peydró Capital Alliance',
  short: 'PCA',
};

export interface NavItem {
  href: string;
  label: string;
}

/* "Solicitar reunión" buttons point to pathFor('meeting', lang), "Contactar" to pathFor('contact', lang)
   (src/i18n/routes.ts). */
