# Peydró Capital Alliance — website

Public website for Peydró Capital Alliance (PCA), built with [Astro](https://astro.build) and SCSS.
Six pages in **Spanish (main) and English** — Inicio, Ecosistemas, GIZA, Quiénes somos, Contacto, Solicitar reunión — plus the legal pages and a 404 page, an ES / EN switch, a light / dark switch, and a phone menu.
The Spanish texts are the literal ones of PCA's specification of December 2026 ("PCA Web · Especificación definitiva"): check it before changing them.
"Solicitar reunión" buttons lead to `/solicitar-reunion`, "Contactar" to `/contacto`. Business Office users have their own circuit in `/asesoramiento`.
See [Languages](#languages-es--en) and [Forms](#forms).

> **Rules from PCA's specification.** Never mention OPUS, NEXUS, LOGOS, PCA OS or investor access. GIZA is a line of individual alliances, not an ecosystem.
> Home Office is "en desarrollo" and the personal line is "futuro". Don't show phones, emails, addresses, staff photos or partners' names until PCA validates them.

> **Company details pending.** The legal pages show PCA's legal name, NIF, address, registry and regulatory status highlighted until they are filled in (`src/data/legal.ts`).
> The CRM is a separate application and is **not** part of this repository.

## Getting started

Requires **Node.js 22.12 or newer** (Astro 6).

```bash
npm ci             # first time, and after pulling changes
npm run dev        # local site at http://localhost:4321 (reloads as you edit)
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run check      # type-check .astro and .ts files
npm run check:build  # after a build: links, forms and QR addresses
npm test             # the rules that spot mistyped emails
npm run check:flow   # the forms flow as it is online now (saves nothing)
```

## Project structure

```
public/                    files served as-is (favicon…)
src/
├─ pages/                  one file = one page; the file name is the URL
│  ├─ index.astro          /                          ┐
│  ├─ ecosistemas.astro    /ecosistemas               │ Spanish: tiny files that render
│  ├─ giza.astro           /giza                      │ components/pages/*.astro with lang="es"
│  ├─ quienes-somos.astro  /quienes-somos             │
│  ├─ contacto.astro       /contacto                  │
│  ├─ solicitar-reunion.astro /solicitar-reunion      ┘
│  ├─ en/                  /en, /en/ecosystems, /en/giza, /en/about, /en/contact, /en/request-meeting…
│  ├─ planificacion-financiera.astro                  Irene's form (GIZA campaign links, hidden)
│  ├─ asesoramiento/       Business Office (hidden from the menu and Google)
│  │  ├─ index.astro       /asesoramiento             landing + department picker
│  │  └─ [area].astro      /asesoramiento/<area>      one page per department
│  ├─ contacto-rapido.astro /contacto-rapido          quick form, outside links only (hidden)
│  ├─ crecimiento-compuesto.astro                     retired: sends visitors to /ecosistemas
│  ├─ privacidad, aviso-legal, terminos, informacion-regulatoria
│  └─ 404.astro            shown for unknown addresses (sends English visitors to /en/not-found)
├─ layouts/
│  ├─ BaseLayout.astro     <head>, top bar, menu, footer — shared by the site pages
│  └─ FunnelLayout.astro   lighter frame for the QR-only pages (no menu, not in Google)
├─ components/             pieces used on several pages
│  ├─ Header.astro         top bar + phone/tablet menu
│  ├─ VisualPanel.astro    gold panel with a line drawing, on the right of each first view
│  ├─ CardArt.astro        small gold header of the cards
│  ├─ ProcessSteps.astro   numbered steps 01–04
│  ├─ CtaBand.astro        dark closing box with a button
│  ├─ Footer.astro
│  ├─ PageHero.astro       the "first view" at the top of inner pages
│  ├─ SiteHead.astro       everything inside <head>
│  ├─ Brand.astro          logo (typed placeholder until the official SVG arrives)
│  ├─ ThemeToggle.astro    Gold ⇄ Dark switch
│  ├─ LangSwitch.astro     ES / EN switch
│  ├─ pages/               the layout of each translated page (HomePage, EcosystemsPage, GizaPage…)
│  ├─ forms/               LeadForm and InquiryForm (the form cards), FormAside (dark side panel), CampaignBanner, EmailHint ("¿Querías decir…?"), HumanCheck (anti-spam box), FormIcon
│  └─ legal/               Fill (highlights details still to fill in)
├─ i18n/                  languages
│  ├─ config.ts            the languages (Spanish is the main one)
│  ├─ routes.ts            the address of each page in each language + which pages are in the menu
│  ├─ ui.ts                shared texts: menu, buttons, footer, palette switch
│  └─ pages/               the texts of each page, Spanish and English side by side
├─ assets/banners/         PCA's campaign pictures (Business Office, Salud, Autónomos)
├─ data/
│  ├─ site.ts              firm name
│  ├─ forms.ts             form settings: departments, buildings, booking links
│  └─ legal.ts             company details, providers and retention for the privacy page
├─ scripts/                browser TypeScript
│  ├─ site.ts              runs on every page (palette, menu, scroll effects)
│  ├─ global/              …its parts
│  ├─ pages/               one file per page (headline entrance, campaign codes…)
│  ├─ forms/               lead forms: steps + checks, QR code tracking, sending
│  └─ utils/
└─ styles/                 SCSS
   ├─ main.scss            global styles, loaded by BaseLayout
   ├─ abstracts/           breakpoints + mixins (no CSS output)
   ├─ base/                colour tokens, reset, typography, layout, motion
   ├─ components/          one partial per shared component
   └─ pages/               one file per page, imported by that page
```

## Common changes

| I want to… | Edit |
| --- | --- |
| Change page text (either language) | `src/i18n/pages/<page>.ts` — the Spanish text first, the English below it |
| Change menu, button or footer text | `src/i18n/ui.ts` |
| Change the firm name | `src/data/site.ts` |
| Put the official logo | `src/components/Brand.astro` and `public/favicon.svg` |
| Change or add a campaign banner of the quick form | `quickBanners` in `src/data/forms.ts` + a picture in `src/assets/banners/` |
| Change the reasons of the contact / meeting forms | `inquiryTopics` in `src/data/forms.ts`, labels in `src/i18n/forms.ts` |
| Change which pages are in the menu, or a page's address | `src/i18n/routes.ts` (the addresses in `campaignEntry` are printed on QR codes: they must keep working) |
| Change the website's address, or the server of the forms | `src/data/addresses.json`, and the other places in [docs/migration.md](docs/migration.md) |
| Change colours or fonts | `src/styles/base/_tokens.scss` |
| Change a screen-size breakpoint | `src/styles/abstracts/_variables.scss` |
| Style something on one page only | `src/styles/pages/<page>.scss` |
| Change a department name, building or booking link | `src/data/forms.ts` |
| Change a text inside the form card (both languages) | `src/i18n/forms.ts` |
| Change which mistyped emails get "¿Querías decir…?" | `src/scripts/forms/email-hint.ts`, then `npm test` |
| Connect a specialist's calendar | `calLink` in `src/data/forms.ts` |
| Company details or a new provider on the privacy page | `src/data/legal.ts` |

### Adding a page (in both languages)

1. Add its addresses to `src/i18n/routes.ts`, e.g. `team: { es: '/equipo', en: '/en/team' }`, its menu label to `nav` in `src/i18n/ui.ts` (both languages), and the key to `mainNav` if it should be in the menu.
2. Write its texts in `src/i18n/pages/team.ts` — a Spanish object, then `const en: typeof es = { … }` (the type check makes sure nothing is missing in English).
3. Write its layout once in `src/components/pages/TeamPage.astro`:

   ```astro
   ---
   import BaseLayout from '../../layouts/BaseLayout.astro';
   import PageHero from '../PageHero.astro';
   import type { Lang } from '../../i18n/config';
   import { team } from '../../i18n/pages/team';
   import '../../styles/pages/team.scss';
   const { lang } = Astro.props as { lang: Lang };
   const t = team[lang];
   ---
   <BaseLayout lang={lang} page="team" title={t.title} description={t.description}>
     <PageHero eyebrow={t.eyebrow} lead={t.lead}><Fragment set:html={t.heading} /></PageHero>
     <section class="sec"><div class="wrap">…</div></section>
   </BaseLayout>
   ```

4. Create the two tiny page files: `src/pages/equipo.astro` with `<TeamPage lang="es" />` and `src/pages/en/team.astro` with `<TeamPage lang="en" />`.
5. Create `src/styles/pages/team.scss` starting with `@use '../abstracts' as *;`.

## Languages (ES / EN)

- **Spanish is the main language**: its pages have no prefix (`/quienes-somos`). English pages live under `/en/` (`/en/about`).
- The **ES / EN switch** (top bar from 760px up, and in the phone menu) opens the same page in the other language, using `src/i18n/routes.ts`. Pages that only exist in Spanish (Business Office, quick form) have no switch.
- Each page tells search engines about its other-language version (`hreflang` links in `<head>`), built with the address in `src/data/addresses.json`.
- **The language never changes by itself:** every link, button and form on an English page leads to English pages (`/en/contact`, `/en/privacy`…), and the same for Spanish.
- **"Page not found":** Vercel shows `/404.html` (Spanish) for every unknown address. A small script there sends English visitors to `/en/not-found`: anyone whose address starts with `/en/`, or who chose English with the switch (remembered in the browser under `pca-lang`, see the privacy policy, section 10).
- **Irene's form** exists in both languages (`/planificacion-financiera`, `/en/financial-planning`) and saves exactly the same fields in both; only the `page` value shows which one was used. Its texts: `src/i18n/pages/planning.ts` (page) and `src/i18n/forms.ts` (form card).
- **The privacy policy** exists in both languages (`/privacidad`, `/en/privacy`); the English one says the Spanish version prevails. Bilingual details (dates, providers, retention) are in `src/data/legal.ts`.
- **Spanish only, on purpose:** the Business Office forms and the quick form (reached through QR codes and outside links, for a Spanish audience).

## Styling conventions

- Every SCSS file that uses breakpoints or mixins starts with `@use '../abstracts' as *;`.
- Breakpoints: `@include down($bp-sm) { … }` → styles for screens narrower than 620px.
- Palette: **Gold is the default**. Colours are CSS custom properties in `_tokens.scss`; the Dark palette overrides them under `[data-theme="dark"]`. For a one-off Dark-only rule use `@include dark { … }` inside a selector.
- Less motion: `@include reduced-motion { … }`. All animations already switch off for visitors who ask their system for less motion.
- Scroll reveal: add `class="reveal"` (and optionally `data-delay="1"`…`"5"`) to fade an element up as it scrolls into view.

## Forms

| Form | Address | How people reach it | What it asks |
| --- | --- | --- | --- |
| 1 · Giza (Irene) | `/planificacion-financiera`, `/en/financial-planning` | GIZA campaign links and QR codes | contact details → optional booking |
| 2 · Business Office | `/asesoramiento` → `/asesoramiento/<area>` | QR codes, and "Solicitar asesoramiento" on the site | contact details → optional booking |
| 3 · Quick | `/contacto-rapido` | **outside links only** | contact details |
| 4 · Contact | `/contacto`, `/en/contact` | the menu, "Contactar" | name, company, email, phone, reason, message |
| 5 · Meeting | `/solicitar-reunion`, `/en/request-meeting` | every "Solicitar reunión" button | the same; the message is optional |

- **Contact and meeting need the backend:** they are sent as `form: "contact"` and `"meeting"`, with `company` and `topic`, and `phone` / `last_name` can be empty.
  The `website-intake` function, the database and the CRM (other repo) must accept that first. Until then the server refuses them and the visitor sees the error message.
- **Old GIZA links keep working:** campaign links and QR codes open `/giza/?c=<code>`. The new GIZA page sends anyone with a code straight to Irene's form, and the visit is counted once.
- **A reason chosen in advance:** `/solicitar-reunion?motivo=home_office` (codes in `inquiryTopics`, `src/data/forms.ts`).
- **Campaign banners:** `/contacto-rapido/?c=salud` and `?c=autonomos` (and codes that start like them, e.g. `salud-enero`) show PCA's banner instead of the dark panel (`quickBanners` in `src/data/forms.ts`).
- The QR-only pages use `FunnelLayout`: no site menu, a short footer, and `noindex` so search engines leave them out.
  Anyone with the address can still open them — hidden is not the same as private.
- **QR / link tracking:** give every QR code or link its own code, e.g. `/asesoramiento?c=renta92-portal-14`.
  `scripts/forms/attribution.ts` reads the code (and any `utm_…` tags) and the form sends it with the lead.
  Nothing is stored in the browser: the code is added to the page's links, so it survives going from the landing page to a form.
- **Field names** (`first_name`, `email`, `building`…) are the future database column names.
- **Sending:** `scripts/forms/submit.ts` sends the lead to the `website-intake` function in Supabase
  (its code lives in the CRM repo, `supabase/functions/website-intake`). The function checks the data again,
  links the campaign code and building, saves the lead and returns its id. The lead shows up in the CRM straight away.
- **Scans:** when someone arrives from outside with `?c=…`, the page sends only that code to the same function,
  so the CRM can show scans → leads for each campaign. No cookies, no personal data.
- The function only answers this website's address (`WEBSITE_URL` in Supabase). After a change of domain, follow
  [docs/migration.md](docs/migration.md).
- **Booking:** after sending, Giza and Business Office offer "Reservar asesoramiento". It opens the specialist's Cal.com page
  with the name and email filled in. Until `calLink` is set in `data/forms.ts`, the button explains the calendar isn't connected yet.
- **WhatsApp (quick form only):** after sending the quick form, the thank-you screen shows "¿Prefieres hablar ahora por WhatsApp?"
  with an "Escribir por WhatsApp" button (`components/forms/WhatsAppCta.astro`, turned on with the `whatsapp` prop of `LeadForm`).
  It opens WhatsApp on a chat with PCA's number (`whatsappNumber` in `data/forms.ts`) with a message already written that
  includes the visitor's first name (texts `wa…` in `i18n/forms.ts`, link in `scripts/forms/whatsapp.ts`).
  Giza and Business Office don't show it. Empty `whatsappNumber` = no button anywhere.
  The privacy tick box on every form also says PCA may contact the visitor by phone, WhatsApp or email.
- A hidden "website" field catches spam bots: if it is filled in, the form pretends to succeed and sends nothing.
- **Privacy:** every form has the privacy tick box with a link to `/privacidad`
  that opens in a new tab, so the visitor doesn't lose what they typed. The message box is always optional.

## Palette switch

The choice is saved in the browser under the `pca-palette` key. A tiny inline script in `BaseLayout.astro` applies a saved Dark choice before the page paints, so there's no flash of Gold. The switch logic is `src/scripts/global/theme.ts`.

## Deploying

The site builds to plain static files in `dist/`, so any static host works (Netlify, Cloudflare Pages, Vercel…):

- build command: `npm run build`
- output directory: `dist`
- Node version: 22

Nothing has to be set on the host: the addresses are in `src/data/addresses.json`.

**Now:** Vercel, connected to this repository. Every push to `main` is published; every pull request gets a preview address.
The settings are in `vercel.json` (build, checks, addresses ending in `/`, permanent redirects of retired pages).
The forms don't send from a preview address: the server only accepts the real one.

**Moving to another GitHub account, host or domain:** follow [docs/migration.md](docs/migration.md).

### Automatic checks

| When | What | File |
| --- | --- | --- |
| Every pull request, and before publishing | the site builds; links, forms and printed QR addresses are right | `npm run check:build` (`scripts/check-build.mjs`) |
| After publishing, or with the "Run workflow" button | the whole forms flow online: pages, QR addresses, server, CRM, calendars, anti-spam. Saves nothing | `npm run check:flow` (`scripts/check-flow.mjs`) |

## Keys and switches that live in this repo

| What | Where | Now |
| --- | --- | --- |
| Cal.com booking pages (one per specialist) | `calLink` in `src/data/forms.ts` (4 departments + Giza) | all connected |
| "You'll receive a confirmation at…" line | `confirmationEmails` in `src/data/forms.ts` | `true` |
| Telegram listed on the privacy page | `telegramAlerts` in `src/data/forms.ts` | `true` since 2026-11-26 (Telegram alerts are on in Supabase, see the CRM repo's `docs/telegram-setup.md`) |
| Addresses: this website, the server that saves the forms, the CRM (only for the check) | `src/data/addresses.json` | the PCA domain and Supabase project |
| Host of the website, on the privacy page | `hosting` in `src/data/legal.ts` | Vercel |

## Before launch

- [ ] Backend ready for the contact and meeting forms (see [Forms](#forms)), then a real test of both.
- [ ] Official vector logo in `Brand.astro` and `favicon.svg`.
- [ ] PCA approves the photos and the use of Sanitas' name and logo (Business Office and quick form banners).

- [x] Move to the real domain (see "Moving to the real domain" above).
- [x] Legal pages: Aviso legal (`/aviso-legal`), Términos de uso (`/terminos`), Información regulatoria (`/informacion-regulatoria`) and Privacidad, in Spanish and English. No separate cookie policy is needed while the site uses no analytics or advertising cookies (explained in Privacidad, section 10).
- [x] Self-host the fonts (Astro Fonts API in `astro.config.mjs`): visitors' browsers no longer contact Google.
- [x] Connect the lead forms to the backend (`src/scripts/forms/submit.ts`) and remove the demo note.
- [x] With the real domain: add it to `ALLOWED_ORIGINS` of the `website-intake` function in Supabase.
- [ ] Fill in the company details and regulatory status in `src/data/legal.ts` (highlighted on the legal pages until done) and have a lawyer review all four legal pages (base texts).
- [ ] Keep the provider list in `src/data/legal.ts` true (email service, WhatsApp, a new host…), and remove the Google Fonts line once fonts are self-hosted.
- [ ] Cal.com links for Irene and the four specialists (`calLink` in `src/data/forms.ts`).
- [ ] Analytics only with cookie consent.

### Anti-spam check (Cloudflare Turnstile)

Every form can ask Cloudflare "is this a person?" before sending. Most visitors see nothing; a suspicious one gets a small box to tick.
If they press the send button without ticking it, the form says so and sends itself once it is ticked (`HumanCheck.astro`, `turnstile.ts`).

1. Cloudflare → Turnstile → Add widget. Hostnames: `www.peydrocapitalalliance.com` and `peydrocapitalalliance.com`. Mode: Managed.
2. Paste the **site key** (public) into `turnstileSiteKey` in `src/data/forms.ts` and deploy. Cloudflare is then also listed on the privacy page automatically.
3. Only after that is live: put the **secret key** in Supabase as `TURNSTILE_SECRET_KEY` (Edge Functions → Secrets). From then on the server rejects sends without a valid check.

Turning it off: remove the secret first, then empty the site key.
