/* "¿Querías decir ana@gmail.com?": spots common typing mistakes in an email address.
   It only suggests, the visitor decides (see "email typed wrong" in lead-form.ts).
   Tests: tests/email-hint.test.ts (npm test) */

/** Mail services people use here, and the endings each one really has. */
const SERVICES: Record<string, string[]> = {
  gmail: ['com'],
  hotmail: ['com', 'es', 'co.uk', 'fr', 'it', 'de'],
  outlook: ['com', 'es', 'fr', 'it', 'de', 'pt'],
  yahoo: ['com', 'es', 'co.uk', 'fr', 'it', 'de', 'ro'],
  icloud: ['com'],
};

/** Real domains that look like a typo of the ones above: never corrected. */
const REAL_NAMES = ['mail', 'email', 'ymail', 'fmail', 'gmx', 'cloud', 'hotel', 'tmail', 'zmail'];

/** Endings that don't exist, only typing mistakes of ".com". */
const BROKEN_COM = ['con', 'cmo', 'ocm', 'comm', 'coom', 'vom', 'xom', 'cpm'];
/** Endings that do exist (Colombia, Cameroon, Oman…), but not for these mail services. */
const UNLIKELY_COM = ['co', 'cm', 'om', 'cim', 'col'];

/** How many slips (wrong, missing, extra or swapped letters) separate two words. */
function slips(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const change = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + change);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** The mail service a name stands for: itself, or the one it is a slip away from (two, for the long names). */
function serviceFor(name: string): string | null {
  if (name in SERVICES) return name;
  if (REAL_NAMES.includes(name)) return null;
  return Object.keys(SERVICES).find((service) => slips(name, service) <= (service.length > 6 ? 2 : 1)) ?? null;
}

/** The address the visitor probably meant, or null when it looks right. "ana@gmial.com" → "ana@gmail.com" */
export function suggestEmail(address: string): string | null {
  const email = address.trim();
  const at = email.lastIndexOf('@');
  const domain = email.slice(at + 1).toLowerCase();
  const dot = domain.indexOf('.');
  if (at < 1 || dot < 1) return null;

  const name = domain.slice(0, dot);
  const ending = domain.slice(dot + 1);
  const service = serviceFor(name);

  let fixed = domain;
  if (service) {
    const endings = SERVICES[service];
    const isCom = (endings.length === 1 && !ending.includes('.')) || BROKEN_COM.includes(ending) || UNLIKELY_COM.includes(ending);
    /* a real address we don't know (yahoo.com.mx, gmail.empresa.es) stays as it is; a wrong name keeps its ending (hotmial.es → hotmail.es) */
    if (endings.includes(ending)) fixed = `${service}.${ending}`;
    else if (isCom) fixed = `${service}.com`;
  } else if (BROKEN_COM.includes(ending)) {
    fixed = `${name}.com`;
  }
  return fixed === domain ? null : `${email.slice(0, at)}@${fixed}`;
}
