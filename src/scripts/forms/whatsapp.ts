/* The "Escribir por WhatsApp" link shown after sending a form (components/forms/WhatsAppCta.astro).
   wa.me opens WhatsApp (the app on a phone, WhatsApp Web on a computer) on a chat with PCA's number,
   with the message already typed in. The visitor only has to press send. No outside imports: easy to test. */

/** wa.me link to `number` with `template` as the message, where {name} becomes the visitor's first name. */
export function whatsappLink(number: string, template: string, firstName: string): string {
  const digits = number.replace(/\D/g, '');
  const name = firstName.trim().replace(/\s+/g, ' ');
  const text = template.replace('{name}', name).replace(/\s+/g, ' ').trim();
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
