// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import addresses from './src/data/addresses.json' with { type: 'json' };

// https://docs.astro.build/en/reference/configuration-reference/
//
// The website's address is "site" in src/data/addresses.json. It is used for the canonical and language links.
// Nothing needs to be set on the host: `npm run build` is enough (Vercel, Netlify, Cloudflare, Hostinger…).
// Only the GitHub Pages workflow (.github/workflows/deploy.yml) fills in SITE_URL and BASE_PATH, because without
// a domain of its own the site lives in a sub-folder there (<account>.github.io/<repository>).
export default defineConfig({
  site: process.env.SITE_URL || addresses.site,
  base: process.env.BASE_PATH || '/',

  /* The two typefaces, served from this site (no request to Google from visitors' browsers, GDPR).
     Astro downloads them from Google Fonts when the site is built and publishes them with it.
     Used in src/components/SiteHead.astro (<Font />) and src/styles/base/_tokens.scss (--font-ui, --font-display). */
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.google(),
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', '-apple-system', 'sans-serif'],
    },
    {
      name: 'Playfair Display',
      cssVariable: '--font-playfair',
      provider: fontProviders.google(),
      weights: [500, 600, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'Playfair Display',
      cssVariable: '--font-playfair',
      provider: fontProviders.google(),
      weights: [500],
      styles: ['italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
  ],
});
