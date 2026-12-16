/* Checks the finished site (dist/) before it is published. Runs on every pull request and before every deploy:
     npm run build && npm run check:build
   It stops the build when something that people or the CRM rely on would break:
     - a link or #anchor between pages that leads nowhere (also when the site lives in a sub-folder);
     - an address printed on QR codes (campaignEntry in src/i18n/routes.ts) that no longer leads to its form;
     - a form page that doesn't send to the server in src/data/addresses.json;
     - canonical / language links that point to another site; the CRM's address showing up in the public site. */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import addresses from '../src/data/addresses.json' with { type: 'json' };
import { allAreas } from '../src/data/forms.ts';
import { advicePath, campaignEntry, routes } from '../src/i18n/routes.ts';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE = (process.env.BASE_PATH || '').replace(/\/+$/, '');
const SITE = new URL(process.env.SITE_URL || addresses.site).origin;
const INTAKE = (process.env.PUBLIC_INTAKE_URL || addresses.intake).replace(/\/+$/, '');

const problems = [];
const fail = (message) => problems.push(message);
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : [join(dir, name)]));
const decode = (text) => text.replace(/&amp;/g, '&').replace(/&#38;/g, '&').replace(/&quot;/g, '"');

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/ is empty: run "npm run build" first.');
  process.exit(1);
}

const files = walk(DIST);
const pages = new Map(files.filter((f) => f.endsWith('.html')).map((f) => [relative(DIST, f), readFileSync(f, 'utf8')]));
const scripts = new Map(files.filter((f) => f.endsWith('.js')).map((f) => [relative(DIST, f), readFileSync(f, 'utf8')]));

/** '/giza' or '/Repository/giza/' -> the page file in dist, or null. */
function fileOf(path) {
  if (BASE && path !== BASE && !path.startsWith(`${BASE}/`)) return null;
  const clean = path.slice(BASE.length).replace(/^\/+|\/+$/g, '');
  return [clean, `${clean}/index.html`, `${clean}.html`, clean === '' ? 'index.html' : null].find(
    (f) => f && existsSync(join(DIST, f)) && statSync(join(DIST, f)).isFile(),
  ) ?? null;
}
/** The page of a site path written without the base, as in routes.ts. */
const pageAt = (path) => pages.get(fileOf(`${BASE}${path}`) ?? '') ?? null;

/* ---------- 1. links between pages ---------- */
let links = 0;
for (const [name, html] of pages) {
  for (const [, , raw] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    const link = decode(raw);
    if (/^(https?:|mailto:|tel:|data:)/.test(link)) continue;
    links += 1;
    const [beforeHash, anchor] = link.split('#');
    const path = beforeHash.split('?')[0];
    const target = path === '' ? name : fileOf(path);
    if (!target) fail(`${name}: the link "${link}" leads nowhere${BASE && !path.startsWith(BASE) ? ` (missing ${BASE}; use url())` : ''}`);
    else if (anchor && !pages.get(target)?.includes(`id="${anchor}"`)) fail(`${name}: there is no #${anchor} in ${target}`);
  }
}

/* ---------- 2. every form is there and sends to the right server ---------- */
/** Every script a page loads, following the imports between them. */
function scriptsOf(html) {
  const seen = new Set();
  const queue = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => fileOf(decode(m[1])));
  /* small scripts are written inside the page, importing the shared ones */
  for (const m of html.matchAll(/from\s*"([^"]+\.js)"|import\s*"([^"]+\.js)"/g)) queue.push(fileOf(decode(m[1] ?? m[2])));
  while (queue.length) {
    const file = queue.pop();
    if (!file || seen.has(file)) continue;
    seen.add(file);
    const folder = file.slice(0, file.lastIndexOf('/') + 1);
    for (const m of (scripts.get(file) ?? '').matchAll(/["']\.\/([^"']+\.js)["']/g)) queue.push(`${folder}${m[1]}`);
  }
  return [...seen].map((file) => scripts.get(file) ?? '').join('\n');
}
function checkForm(path, kind) {
  const html = pageAt(path);
  if (!html) return fail(`the form page ${path} is missing`);
  if (!html.includes(`data-kind="${kind}"`)) return fail(`${path} should show the "${kind}" form and doesn't`);
  if (!scriptsOf(html).includes(INTAKE)) fail(`the form in ${path} doesn't send to ${INTAKE}`);
}
for (const lang of ['es', 'en']) {
  checkForm(routes.contact[lang], 'contact');
  checkForm(routes.meeting[lang], 'meeting');
  checkForm(routes.planning[lang], 'giza');
}
checkForm(campaignEntry.quick, 'quick');
for (const area of allAreas) checkForm(`${advicePath}/${area.slug}`, 'business_office');

/* ---------- 3. addresses printed on QR codes ---------- */
const gizaEntry = pageAt(campaignEntry.giza) ?? '';
const sendsOn = gizaEntry.includes(`location.replace("${BASE}${routes.planning.es}/" + location.search)`);
if (!gizaEntry.includes('data-kind="giza"') && !sendsOn) {
  fail(`${campaignEntry.giza}?c=… (GIZA QR codes) no longer leads to the form at ${routes.planning.es}`);
}
const office = pageAt(campaignEntry.business_office) ?? '';
for (const area of allAreas) {
  if (!office.includes(`${advicePath}/${area.slug}"`)) fail(`${campaignEntry.business_office} (Renta 92 QR codes) has no link to ${area.name}`);
}

/* ---------- 4. the right site, and nothing that shouldn't be public ---------- */
for (const [name, html] of pages) {
  for (const [, href] of html.matchAll(/<link rel="(?:canonical|alternate)"[^>]*href="([^"]+)"/g)) {
    if (!href.startsWith(`${SITE}/`)) fail(`${name}: a search-engine link points to ${href} instead of ${SITE}`);
  }
}
const crmHost = new URL(addresses.crm).host;
for (const [name, text] of [...pages, ...scripts]) {
  if (text.includes(crmHost)) fail(`${name}: shows the CRM's address (${crmHost}); the CRM isn't reachable from the website`);
}

console.log(`${pages.size} pages, ${links} internal links, site ${SITE}${BASE}, forms send to ${INTAKE}`);
if (problems.length) {
  const shown = [...new Set(problems)].slice(0, 25);
  console.error(`\n${problems.length} problem(s)${problems.length > 25 ? ', the first 25' : ''}:\n${shown.map((p) => `  ✗ ${p}`).join('\n')}`);
  process.exit(1);
}
console.log('✓ links, forms and QR addresses are right');
