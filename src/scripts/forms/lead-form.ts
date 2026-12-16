/* Behaviour of every form (components/forms/LeadForm.astro and InquiryForm.astro):
   checking the fields, sending, and the screens after sending.
   Loaded by each page that shows a form:  <script>import '../scripts/forms/lead-form';</script> */
import type { FormKind } from '../../data/forms';
import { prefersReducedMotion } from '../utils/motion';
import { carryAttribution, readAttribution } from './attribution';
import { suggestEmail } from './email-hint';
import { HumanCheckRefused, submitLead, type LeadPayload } from './submit';
import { startHumanCheck } from './turnstile';
import { whatsappLink } from './whatsapp';

type StepName = 'contact' | 'done' | 'finished';
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
/** Matches the data-field="…" boxes in LeadForm.astro and InquiryForm.astro, in the order they are checked */
const FIELDS = ['full_name', 'first_name', 'last_name', 'email', 'phone', 'building', 'unit', 'topic', 'message', 'privacy'] as const;
type FieldName = (typeof FIELDS)[number];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?\d{9,15}$/;

/** "+34 600-00 00 00" → "+34600000000": keeps the digits and a leading + ("0034…" becomes "+34…"). */
function normalisePhone(raw: string): string {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, '');
  if (trimmed.startsWith('+')) return `+${digits}`;
  return digits.startsWith('00') ? `+${digits.slice(2)}` : digits;
}

/** Cal.com page with the visitor's name and email already filled in, and the lead id attached
    (Cal.com sends that id back to us when the booking is made, so we can link the two). */
function bookingUrl(calLink: string, lead: LeadPayload, leadId: string): string {
  const base = /^https?:\/\//.test(calLink) ? calLink : `https://cal.com/${calLink.replace(/^\/+/, '')}`;
  const url = new URL(base);
  url.searchParams.set('name', [lead.first_name, lead.last_name].filter(Boolean).join(' '));
  url.searchParams.set('email', lead.email);
  if (lead.message) url.searchParams.set('notes', lead.message);
  url.searchParams.set('metadata[leadId]', leadId);
  return url.toString();
}

function initLeadForm(root: HTMLElement, form: HTMLFormElement): void {
  const kind = root.dataset.kind as FormKind;
  const area = root.dataset.area || null;
  const calLink = root.dataset.cal ?? '';
  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
  const submitButton = form.querySelector<HTMLButtonElement>('[data-submit]');
  const submitLabel = submitButton?.querySelector<HTMLElement>('[data-label]');
  const idleLabel = submitLabel?.textContent ?? '';
  const sendError = form.querySelector<HTMLElement>('[data-send-error]');
  const attribution = readAttribution();
  const humanCheck = startHumanCheck(
    root.querySelector<HTMLElement>('[data-turnstile-box]'),
    root.dataset.turnstile ?? '',
    root.dataset.lang ?? 'es',
    {
      onPassed: () => {
        if (!sendWhenTicked) return;
        sendWhenTicked = false;
        submitButton?.click(); // they had already pressed the send button
      },
      onFailed: () => {
        if (!sendWhenTicked) return;
        sendWhenTicked = false;
        showHumanNote('failed');
      },
    },
  );
  let sendWhenTicked = false;

  let busy = false;
  let sent: { lead: LeadPayload; leadId: string } | null = null;

  const control = (name: string) => form.querySelector<Control>(`[name="${name}"]`);
  const value = (name: string) => (control(name)?.value ?? '').trim();

  /** An optional field left empty is always right. */
  const emptyAndOptional = (name: string) => value(name) === '' && control(name)?.required === false;

  /* one rule per field; a field shows its red message while its rule fails */
  const rules: Record<FieldName, () => boolean> = {
    full_name: () => value('full_name').length > 0,
    first_name: () => value('first_name').length > 0,
    last_name: () => value('last_name').length > 0,
    email: () => EMAIL_PATTERN.test(value('email')),
    phone: () => emptyAndOptional('phone') || PHONE_PATTERN.test(normalisePhone(value('phone'))),
    building: () => value('building') !== '',
    unit: () => value('unit') !== '',
    topic: () => value('topic') !== '',
    message: () => emptyAndOptional('message') || value('message') !== '',
    privacy: () => (control('privacy') as HTMLInputElement | null)?.checked === true,
  };

  const isFieldName = (name: string | undefined): name is FieldName => name !== undefined && name in rules;
  const setError = (name: FieldName, hasError: boolean) => {
    root.querySelector(`[data-field="${name}"]`)?.classList.toggle('err', hasError);
    control(name)?.setAttribute('aria-invalid', String(hasError));
  };

  /** Checks every field on the page, marks the wrong ones and focuses the first. */
  function validate(): boolean {
    const present = FIELDS.filter((name) => root.querySelector(`[data-field="${name}"]`));
    const failed = present.filter((name) => !rules[name]());
    present.forEach((name) => setError(name, failed.includes(name)));
    const [firstWrong] = failed;
    if (firstWrong) control(firstWrong)?.focus();
    return failed.length === 0;
  }

  function show(name: StepName): void {
    steps.forEach((step) => step.classList.toggle('on', step.dataset.step === name));
    root.querySelector<HTMLElement>(`[data-step="${name}"] .lf-title`)?.focus({ preventScroll: true });
    /* on phones the card can be taller than the screen: bring its top back into view */
    const top = root.getBoundingClientRect().top;
    if (top < 96 || top > window.innerHeight * 0.6) { // 96 = under the fixed top bar
      root.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function buildLead(): LeadPayload {
    /* contact and meeting ask for "Nombre y apellidos" in one box: the first word is the name, the rest the surnames */
    const [firstWord = '', ...otherWords] = value('full_name').split(/\s+/);
    const inquiry = kind === 'contact' || kind === 'meeting';
    return {
      form: kind,
      area,
      interests: [], // the interests step was removed: always empty, kept so the saved data keeps its shape
      first_name: inquiry ? firstWord : value('first_name'),
      last_name: inquiry ? otherWords.join(' ') || null : value('last_name'),
      email: value('email').toLowerCase(),
      phone: normalisePhone(value('phone')) || null,
      ...(inquiry ? { company: value('company') || null, topic: value('topic') } : {}),
      building: value('building') || null,
      unit: value('unit') || null,
      message: value('message') || null,
      privacy_accepted: true,
      campaign: attribution.campaign,
      utm: attribution.utm,
      page: window.location.pathname,
    };
  }

  function showSent(lead: LeadPayload, leadId: string): void {
    sent = { lead, leadId };
    root.querySelectorAll<HTMLElement>('[data-echo]').forEach((el) => {
      const key = el.dataset.echo as keyof LeadPayload;
      el.textContent = String(lead[key] ?? '');
    });
    /* "Escribir por WhatsApp": the ready-made message, now with the visitor's first name */
    root.querySelectorAll<HTMLAnchorElement>('[data-wa-link]').forEach((link) => {
      link.href = whatsappLink(link.dataset.waNumber ?? '', link.dataset.waMessage ?? '', lead.first_name);
    });
    show('done');
  }

  /* once a field has been marked wrong, re-check it while the visitor fixes it */
  const recheck = (event: Event) => {
    const box = (event.target as HTMLElement).closest<HTMLElement>('[data-field]');
    const name = box?.dataset.field;
    if (box && isFieldName(name) && box.classList.contains('err') && rules[name]()) setError(name, false);
  };
  form.addEventListener('input', recheck);
  form.addEventListener('change', recheck);

  /* ---------- email typed wrong: "¿Querías decir ana@gmail.com?" (components/forms/EmailHint.astro) ----------
     Asked when leaving the box and, if it wasn't answered, once more when sending. Only a question: "No, está bien así"
     or pressing the send button again sends the address as it was typed. */
  const email = control('email');
  const hintBox = root.querySelector<HTMLElement>('[data-hint-box]');
  let keptAddress = ''; // the visitor said this one is right
  let sendAfterAnswer = false;
  let pressing = false; // a mouse button or a finger is down
  let askAfterPress = false;

  function showEmailHint(): boolean {
    const suggestion = value('email') === keptAddress ? null : suggestEmail(value('email'));
    const address = hintBox?.querySelector<HTMLElement>('[data-hint-address]');
    if (!hintBox || !address) return false;
    if (suggestion) address.textContent = suggestion;
    hintBox.hidden = !suggestion;
    return suggestion !== null;
  }
  /** True when the form has to wait for an answer. */
  function askAboutEmail(): boolean {
    if (!showEmailHint()) return false;
    if (sendAfterAnswer) return false; // already asked, and the send button was pressed again
    sendAfterAnswer = true;
    hintBox?.querySelector<HTMLElement>('[data-hint-fix]')?.focus();
    return true;
  }
  function answerEmailHint(address: string): void {
    if (email) email.value = address;
    keptAddress = address;
    if (hintBox) hintBox.hidden = true;
    if (sendAfterAnswer) submitButton?.click(); // they had already pressed the send button
    else email?.focus();
  }
  /* The question takes up room and moves what is below it. If the visitor left the box by pressing something
     (the privacy tick, the send button…), it waits for that press to end, or the press would miss its target. */
  document.addEventListener('pointerdown', () => {
    pressing = true;
  });
  ['pointerup', 'pointercancel'].forEach((type) =>
    document.addEventListener(type, () =>
      setTimeout(() => {
        pressing = false;
        if (askAfterPress) showEmailHint();
        askAfterPress = false;
      }, 300), // on phones the click comes a moment after the finger is lifted
    ),
  );
  email?.addEventListener('change', () => {
    if (pressing) askAfterPress = true;
    else showEmailHint();
  });
  email?.addEventListener('input', () => {
    sendAfterAnswer = false;
    askAfterPress = false;
    if (hintBox) hintBox.hidden = true;
  });
  hintBox?.querySelector('[data-hint-fix]')?.addEventListener('click', () => answerEmailHint(suggestEmail(value('email')) ?? value('email')));
  hintBox?.querySelector('[data-hint-keep]')?.addEventListener('click', () => answerEmailHint(value('email')));

  /* ---------- reason chosen in advance: ?motivo=giza in the address, or a card with data-topic="giza" ---------- */
  const chooseTopic = (topic: string) => {
    const select = control('topic');
    if (!(select instanceof HTMLSelectElement) || !Array.from(select.options).some((o) => o.value === topic)) return;
    select.value = topic;
    if (topic) setError('topic', false);
  };
  chooseTopic(new URLSearchParams(window.location.search).get('motivo') ?? '');
  document.querySelectorAll<HTMLAnchorElement>('a[data-topic]').forEach((link) =>
    link.addEventListener('click', () => chooseTopic(link.dataset.topic ?? '')),
  );

  /* ---------- anti-spam check: "marca la casilla de abajo" or "no hemos podido confirmar…" (HumanCheck.astro) ---------- */
  function showHumanNote(which: 'tick' | 'failed' | null): void {
    root.querySelectorAll<HTMLElement>('[data-human-note]').forEach((note) => {
      note.hidden = note.dataset.humanNote !== which;
      if (note.hidden) return;
      note.focus({ preventScroll: true }); // the next Tab goes to the box
      note.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    });
  }

  /* ---------- sending ---------- */
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    if (!validate()) return;
    if (askAboutEmail()) return;
    sendWhenTicked = false;
    showHumanNote(null);

    const lead = buildLead();

    /* the hidden spam trap was filled in: act as if it worked, send nothing */
    if (value('website')) {
      showSent(lead, 'ignored');
      return;
    }

    busy = true;
    if (submitButton) submitButton.disabled = true;
    /* "Enviando…" / "Sending…", in the page's language (data-sending-label in LeadForm.astro) */
    if (submitLabel) submitLabel.textContent = submitButton?.dataset.sendingLabel ?? 'Enviando…';
    if (sendError) sendError.hidden = true;
    try {
      /* With the human check on, wait for its token first (usually ready long before the click). */
      const token = humanCheck ? await humanCheck.token() : null;
      if (humanCheck && !token) {
        sendWhenTicked = humanCheck.asking();
        showHumanNote(sendWhenTicked ? 'tick' : 'failed');
        return;
      }
      try {
        const { leadId } = await submitLead(lead, token);
        showSent(lead, leadId);
      } finally {
        humanCheck?.reset(); // each token works once
      }
    } catch (error) {
      console.error('Lead could not be sent', error);
      if (error instanceof HumanCheckRefused) showHumanNote('failed');
      else if (sendError) sendError.hidden = false;
    } finally {
      busy = false;
      if (submitButton) submitButton.disabled = false;
      if (submitLabel) submitLabel.textContent = idleLabel;
    }
  });

  /* ---------- after sending: book a meeting or finish ---------- */
  root.querySelector('[data-book]')?.addEventListener('click', () => {
    if (!sent) return;
    if (calLink) {
      window.open(bookingUrl(calLink, sent.lead, sent.leadId), '_blank', 'noopener');
      root.querySelector<HTMLElement>('[data-cal-opened]')?.removeAttribute('hidden');
    } else {
      root.querySelector<HTMLElement>('[data-cal-missing]')?.removeAttribute('hidden');
    }
  });
  root.querySelector('[data-finish]')?.addEventListener('click', () => show('finished'));

}

carryAttribution();
document.querySelectorAll<HTMLElement>('[data-lead-form]').forEach((root) => {
  const form = root.querySelector<HTMLFormElement>('form');
  if (form) initLeadForm(root, form);
});
