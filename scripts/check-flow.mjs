/* Checks the forms flow as it is ONLINE right now, from the QR code to the CRM. Nothing is saved: no leads, no scans.
   Run it after every change of address, host, domain or GitHub account:
     GitHub → Actions → "Check the forms flow" → Run workflow      (also runs by itself after each deploy)
     npm run check:flow                                            (on a computer)
   The addresses come from src/data/addresses.json. To try a new place before switching, override them:
     SITE_URL=https://… CRM_URL=https://… npm run check:flow
   What it can't see from outside (emails, Telegram, a real booking) is listed at the end: send one test per form. */
import { appendFileSync } from 'node:fs';
import addresses from '../src/data/addresses.json' with { type: 'json' };
import { allAreas, areas, giza, inquiryTopics, turnstileSiteKey } from '../src/data/forms.ts';
import { advicePath, campaignEntry, routes } from '../src/i18n/routes.ts';

const trim = (address) => address.replace(/\/+$/, '');
const SITE = trim(process.env.SITE_URL || addresses.site);
const CRM = trim(process.env.CRM_URL || addresses.crm);
const INTAKE = trim(process.env.INTAKE_URL || addresses.intake);
const FUNCTIONS = INTAKE.replace(/\/website-intake$/, '');
const OLD_SITES = (process.env.OLD_SITES?.split(',') ?? addresses.oldSites).map((s) => trim(s.trim())).filter(Boolean);
const SITE_ORIGIN = new URL(SITE).origin;
const CRM_ORIGIN = new URL(CRM).origin;

/* ---------- the report ---------- */
const rows = [];
const ok = (part, what) => rows.push({ icon: '✅', part, what, fix: '' });
const warn = (part, what, fix = '') => rows.push({ icon: '⚠️', part, what, fix });
const bad = (part, what, fix = '') => rows.push({ icon: '❌', part, what, fix });

async function get(address, options = {}) {
  try {
    const res = await fetch(address, {
      redirect: 'follow',
      signal: AbortSignal.timeout(20_000),
      ...options,
      headers: { 'User-Agent': 'PCA flow check', ...options.headers },
    });
    const body = await res.text().catch(() => '');
    return { status: res.status, url: res.url || address, headers: res.headers, body };
  } catch (error) {
    return { status: 0, url: address, headers: new Headers(), body: '', error: String(error.cause?.code ?? error.message) };
  }
}
const why = (r) => (r.status ? `answers ${r.status}` : `doesn't answer (${r.error})`);

/* ---------- 1. the website and its forms ---------- */
const home = await get(`${SITE}/`);
if (home.status !== 200) {
  bad('Website', `${SITE} ${why(home)}`, 'Host and DNS: is the domain pointing to the new host, with HTTPS ready?');
} else if (new URL(home.url).origin !== SITE_ORIGIN) {
  bad('Website', `${SITE} sends visitors to ${new URL(home.url).origin}`, '"site" in src/data/addresses.json must be the final address');
} else ok('Website', `${SITE} is online`);

const formPages = [
  [campaignEntry.quick, 'quick', 'Quick form'],
  ...allAreas.map((a) => [`${advicePath}/${a.slug}/`, 'business_office', `Business Office · ${a.name}`]),
  [`${routes.planning.es}/`, 'giza', "Irene's form (Giza)"],
  [`${routes.contact.es}/`, 'contact', 'Contacto'],
  [`${routes.meeting.es}/`, 'meeting', 'Solicitar reunión'],
  [`${routes.planning.en}/`, 'giza', "Irene's form, English"],
  [`${routes.contact.en}/`, 'contact', 'Contact, English'],
  [`${routes.meeting.en}/`, 'meeting', 'Request a meeting, English'],
];

/** Every script a page loads, following the imports between them. */
const scriptCache = new Map();
async function scriptsOf(page) {
  const queue = [
    ...[...page.body.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]),
    ...[...page.body.matchAll(/import\s*(?:[^"']*from\s*)?["']([^"']+\.js)["']/g)].map((m) => m[1]),
  ].map((src) => new URL(src, page.url).href);
  const seen = new Set();
  let code = page.body;
  while (queue.length) {
    const src = queue.pop();
    if (seen.has(src) || new URL(src).origin !== new URL(page.url).origin) continue;
    seen.add(src);
    if (!scriptCache.has(src)) scriptCache.set(src, (await get(src)).body);
    const text = scriptCache.get(src);
    code += text;
    for (const m of text.matchAll(/["']\.\/([^"']+\.js)["']/g)) queue.push(new URL(m[1], src).href);
  }
  return code;
}

let formsRight = 0;
for (const [path, kind, name] of formPages) {
  const page = await get(`${SITE}${path}`);
  if (page.status !== 200) bad(name, `${path} ${why(page)}`, 'Is the latest version of the website deployed?');
  else if (!page.body.includes(`data-kind="${kind}"`)) bad(name, `${path} doesn't show its form`, 'Check the page in the website repo');
  else if (!(await scriptsOf(page)).includes(INTAKE)) {
    bad(name, `${path} sends to another server, not ${INTAKE}`, '"intake" in src/data/addresses.json, then deploy again');
  } else formsRight += 1;
}
if (formsRight === formPages.length) ok('Forms', `the ${formsRight} form pages are online and send to the right server`);

/* ---------- 2. addresses printed on QR codes (nothing is counted: scans need a real browser) ---------- */
for (const [form, path] of Object.entries(campaignEntry)) {
  const page = await get(`${SITE}${path}?c=prueba`);
  const right =
    page.status === 200 &&
    new URL(page.url).searchParams.get('c') === 'prueba' &&
    (form === 'giza'
      ? page.body.includes('data-kind="giza"') || page.body.includes(`${routes.planning.es}/" + location.search`)
      : form === 'quick'
        ? page.body.includes('data-kind="quick"')
        : page.body.includes(`${advicePath}/${areas[0].slug}`));
  if (right) ok('QR codes', `${path}?c=… opens its form and keeps the campaign code`);
  else bad('QR codes', `${path}?c=… ${page.status === 200 ? 'no longer leads to its form, or loses the code' : why(page)}`, 'Printed QR codes use this address: it has to keep working');
}
for (const old of OLD_SITES) {
  for (const path of Object.values(campaignEntry)) {
    const page = await get(`${old}${path}?c=prueba`);
    const end = new URL(page.url);
    if (page.status === 200 && end.origin === SITE_ORIGIN && end.pathname.endsWith(path) && end.searchParams.get('c') === 'prueba') {
      ok('Old address', `${old}${path}?c=… arrives at the new site with its code`);
    } else {
      bad('Old address', `${old}${path}?c=… ends at ${page.url} (${page.status || page.error})`, 'At the old domain: permanent redirect (301) that keeps the path and what follows the "?"');
    }
  }
}

/* ---------- 3. the server accepts this website ---------- */
const preflight = (url, origin) =>
  get(url, { method: 'OPTIONS', headers: { Origin: origin, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' } });
const allows = (r, origin) => r.status === 204 && r.headers.get('access-control-allow-origin') === origin;

const door = await preflight(`${INTAKE}/lead`, SITE_ORIGIN);
if (allows(door, SITE_ORIGIN)) ok('Server', `accepts forms sent from ${SITE_ORIGIN}`);
else if (!door.status) bad('Server', `${INTAKE} ${why(door)}`, 'Is the Supabase project running, and "intake" in src/data/addresses.json right?');
else bad('Server', `refuses forms sent from ${SITE_ORIGIN}`, `Supabase → Edge Functions → Secrets → WEBSITE_URL = ${SITE}`);

const stranger = await preflight(`${INTAKE}/lead`, 'https://example.com');
if (allows(stranger, 'https://example.com')) bad('Server', 'accepts forms from any website', 'Check WEBSITE_URL and ALLOWED_ORIGINS in Supabase');

/* An incomplete form on purpose: the server answers with what is missing, and saves nothing. */
if (allows(door, SITE_ORIGIN)) {
  const unknown = [];
  let limited = false;
  for (const kind of ['quick', 'business_office', 'giza', ...Object.keys(inquiryTopics)]) {
    const r = await get(`${INTAKE}/lead`, {
      method: 'POST',
      headers: { Origin: SITE_ORIGIN, 'Content-Type': 'application/json' },
      body: JSON.stringify({ form: kind }),
    });
    let answer = {};
    try {
      answer = JSON.parse(r.body);
    } catch {
      /* not JSON: reported below */
    }
    if (r.status === 429) limited = true;
    else if (r.status !== 400 || !Array.isArray(answer.fields)) bad('Server', `unexpected answer for the "${kind}" form (${r.status})`, 'Supabase → Edge Functions → website-intake → Logs');
    else if (answer.fields.includes('form')) unknown.push(kind);
  }
  if (unknown.length) bad('Server', `doesn't know these forms yet: ${unknown.join(', ')}`, 'Apply the database change and deploy the functions of the CRM repo');
  else if (limited) warn('Server', 'asked too many times in a row; wait 10 minutes to check the form types again');
  else ok('Server', 'knows the five forms');
}

/* ---------- 4. the CRM: links in emails and alerts, and the QR codes it makes ---------- */
const crm = await get(`${CRM}/`);
if (crm.status !== 200) bad('CRM', `${CRM} ${why(crm)}`, 'Host and DNS of the CRM');
else {
  ok('CRM', `${CRM} is online`);
  const code = await scriptsOf(crm);
  if (code.includes(SITE)) ok('CRM', `its QR codes and campaign links open ${SITE}`);
  else bad('CRM', `its QR codes don't open ${SITE}`, 'VITE_WEBSITE_URL in .env.production of the CRM repo, then deploy it again');
  if (!code.includes(new URL(INTAKE).origin)) bad('CRM', `reads another database, not ${new URL(INTAKE).origin}`, 'VITE_SUPABASE_URL in .env.production of the CRM repo');
}
const crmDoor = await preflight(`${FUNCTIONS}/crm-actions/notify`, CRM_ORIGIN);
if (allows(crmDoor, CRM_ORIGIN)) ok('CRM', 'may use the server (invitations, emails when a lead is reassigned)');
else bad('CRM', `the server refuses ${CRM_ORIGIN}`, `Supabase → Edge Functions → Secrets → CRM_URL = ${CRM}/`);

/* ---------- 5. bookings ---------- */
const calendars = [...new Set([...areas.map((a) => a.calLink), giza.calLink].filter(Boolean))];
const closed = [];
let unsure = 0;
for (const link of calendars) {
  const page = await get(/^https?:/.test(link) ? link : `https://cal.com/${link.replace(/^\/+/, '')}`);
  if (page.status === 404) closed.push(link);
  else if (page.status !== 200) unsure += 1;
}
if (closed.length) bad('Bookings', `these calendars don't exist: ${closed.join(', ')}`, 'calLink in src/data/forms.ts');
else if (unsure) warn('Bookings', `Cal.com didn't let the check open ${unsure} of ${calendars.length} calendars`, 'Open them by hand');
else ok('Bookings', `the ${calendars.length} Cal.com calendars open`);

const webhook = await get(`${FUNCTIONS}/cal-webhook`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
if (webhook.status === 401) ok('Bookings', 'the server listens to Cal.com and refuses unsigned messages');
else if (webhook.status === 503) bad('Bookings', 'bookings are not saved on the lead', 'CAL_WEBHOOK_SECRET is missing in Supabase → Edge Functions → Secrets');
else bad('Bookings', `the Cal.com address ${why(webhook)}`, 'Supabase → Edge Functions → cal-webhook');

/* ---------- 6. the anti-spam check accepts this domain (needs a browser) ---------- */
if (turnstileSiteKey && home.status === 200) {
  let chromium = null;
  try {
    ({ chromium } = await import('playwright-core'));
  } catch {
    warn('Anti-spam', 'not checked: it needs a browser', 'Run this check from GitHub → Actions');
  }
  if (chromium) {
    try {
      const browser = await chromium.launch({ channel: 'chrome' });
      const page = await browser.newPage();
      const errors = [];
      page.on('console', (m) => /turnstile/i.test(m.text()) && errors.push(m.text()));
      page.on('pageerror', (e) => /turnstile/i.test(e.message) && errors.push(e.message));
      await page.goto(`${SITE}${campaignEntry.quick}`, { waitUntil: 'load' });
      await page.waitForFunction(() => document.querySelector('[name="cf-turnstile-response"]'), null, { timeout: 15_000 }).catch(() => null);
      await page.waitForTimeout(6_000);
      const code = errors.join(' ').match(/\b(1101\d\d|110200)\b/)?.[1];
      const started = await page.evaluate(() => Boolean(document.querySelector('[name="cf-turnstile-response"]')));
      await browser.close();
      const host = new URL(SITE).hostname;
      if (code === '110200') bad('Anti-spam', `Cloudflare doesn't allow ${host}: no form can be sent`, `Cloudflare → Turnstile → the widget → Hostname Management → add ${host}`);
      else if (code) bad('Anti-spam', `the site key is wrong (Cloudflare error ${code})`, 'turnstileSiteKey in src/data/forms.ts');
      else if (started) ok('Anti-spam', `Cloudflare's check starts on ${host}`);
      else warn('Anti-spam', "Cloudflare's check didn't load in the test browser", 'Send a real test form to be sure');
    } catch (error) {
      warn('Anti-spam', `the test browser failed (${String(error.message).split('\n')[0]})`, 'Send a real test form to be sure');
    }
  }
}

/* ---------- result ---------- */
const failed = rows.filter((r) => r.icon === '❌').length;
const byHand = [
  'one test from each form (surname "Prueba"): the lead appears in the CRM with its form, campaign and person in charge',
  'the emails arrive (visitor, person in charge, owners) and "Abrir en el CRM" opens the right lead',
  'the Telegram group gets the alert, and its button opens the CRM',
  'booking a slot after the form moves the lead to "Reunión agendada"',
  '"¿Has olvidado la contraseña?" in the CRM: the link in the email opens the CRM',
];
console.log(`\nForms flow of ${SITE}\n`);
for (const r of rows) console.log(`${r.icon} ${r.part}: ${r.what}${r.fix ? `\n     → ${r.fix}` : ''}`);
console.log(`\n${failed ? `${failed} problem(s) to fix.` : 'Everything that can be checked from outside works.'}\nBy hand:\n${byHand.map((t) => `  · ${t}`).join('\n')}`);
if (process.env.GITHUB_STEP_SUMMARY) {
  const cell = (t) => t.replace(/\|/g, '\\|');
  appendFileSync(
    process.env.GITHUB_STEP_SUMMARY,
    `## ${failed ? `❌ ${failed} problem(s)` : '✅ The flow works'} · ${SITE}\n\n| | Part | What | How to fix it |\n| --- | --- | --- | --- |\n` +
      rows.map((r) => `| ${r.icon} | ${r.part} | ${cell(r.what)} | ${cell(r.fix)} |`).join('\n') +
      `\n\n**Check by hand, once:**\n${byHand.map((t) => `- [ ] ${t}`).join('\n')}\n`,
  );
}
process.exit(failed && process.env.REPORT_ONLY !== 'true' ? 1 : 0);
