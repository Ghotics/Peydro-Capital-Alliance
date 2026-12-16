/* npm test */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { suggestEmail } from '../src/scripts/forms/email-hint.ts';

const typos: Record<string, string> = {
  'gmial.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmil.com': 'gmail.com',
  'gnail.com': 'gmail.com', 'gmaill.com': 'gmail.com', 'gmali.com': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.es': 'gmail.com',
  'gmail.co': 'gmail.com', 'gmail.cm': 'gmail.com', 'gmail.comm': 'gmail.com', 'gmial.con': 'gmail.com',
  'hotmial.com': 'hotmail.com', 'hotmal.es': 'hotmail.es', 'homtail.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'otmail.com': 'hotmail.com',
  'outlok.com': 'outlook.com', 'oulook.es': 'outlook.es', 'outlook.cmo': 'outlook.com',
  'yaho.es': 'yahoo.es', 'yahooo.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'iclud.com': 'icloud.com', 'icloud.es': 'icloud.com',
  'miempresa.con': 'miempresa.com',
};
const right = [
  'gmail.com', 'hotmail.com', 'hotmail.es', 'outlook.com', 'outlook.es', 'yahoo.com', 'yahoo.es', 'yahoo.com.mx', 'yahoo.co.uk', 'icloud.com',
  'mail.com', 'email.com', 'ymail.com', 'gmx.com', 'gmx.es', 'live.com', 'msn.com', 'me.com', 'proton.me', 'protonmail.com', 'telefonica.net',
  'movistar.es', 'peydrocapitalalliance.com', 'renta92.es', 'cloud.com', 'hotel.es', 'empresa.co', 'empresa.cm', 'mail.empresa.com', 'ucm.es',
  'madrid.org', 'gmail.empresa.es',
];

test('spots the usual mistakes', () => {
  for (const [typed, meant] of Object.entries(typos)) assert.equal(suggestEmail(`ana.r@${typed}`), `ana.r@${meant}`, typed);
});
test('leaves right addresses alone', () => {
  for (const domain of right) assert.equal(suggestEmail(`ana.r@${domain}`), null, domain);
});
test('keeps what goes before the @, and copes with unfinished text', () => {
  assert.equal(suggestEmail(' Ana.Ruiz+pca@GMIAL.com '), 'Ana.Ruiz+pca@gmail.com');
  for (const text of ['', 'ana', 'ana@', '@gmial.com', 'ana@gmial', 'ana@.com']) assert.equal(suggestEmail(text), null, text);
});
