/* Texts inside the lead form card (components/forms/LeadForm.astro) and the short privacy notice
   (components/forms/PrivacyNotice.astro), in both languages.
   The Business Office and quick forms use Spanish (the default); the Giza form follows the page language.
   What gets SAVED never depends on the language: field names and values are the same in both. */

const es = {
  /* defaults the pages can override */
  title: 'Solicita tu asesoramiento gratuito',
  intro: 'Déjanos tus datos y, si lo deseas, una nota sobre tu consulta. No necesitas indicar el nombre de tu empresa.',
  messageLabel: 'Nota',
  messagePlaceholder: 'Cuéntanos brevemente el motivo del asesoramiento…',
  submitLabel: 'Enviar solicitud',
  sending: 'Enviando…',
  bookingWith: 'el especialista',
  backLabel: 'Volver',
  homeLabel: 'Volver al inicio',


  /* the form */
  firstName: 'Nombre',
  firstNamePlaceholder: 'Tu nombre',
  firstNameError: 'Escribe tu nombre.',
  lastName: 'Apellidos',
  lastNamePlaceholder: 'Tus apellidos',
  lastNameError: 'Escribe tus apellidos.',
  email: 'Correo electrónico',
  emailPlaceholder: 'tu@email.com',
  emailError: 'Escribe un correo válido, por ejemplo nombre@email.com.',
  phone: 'Número de teléfono',
  phoneError: 'Escribe un teléfono válido, con al menos 9 cifras.',
  building: 'Edificio',
  buildingSelect: 'Selecciona tu edificio',
  buildingOption: 'Edificio',
  buildingError: 'Elige tu edificio.',
  unit: 'Número de local',
  unitPlaceholder: 'Ej.: 101',
  unitError: 'Escribe el número de tu local.',
  optional: '(opcional)',
  honeypot: 'Página web',
  consentBefore: 'He leído la',
  consentLink: 'Política de privacidad',
  consentAfter: 'y la información sobre el tratamiento de mis datos, y acepto que PCA me contacte por teléfono, WhatsApp o correo electrónico para atender mi solicitud.',
  consentError: 'Para enviar la solicitud tienes que aceptar la política de privacidad y que te contactemos.',
  sendError: 'No hemos podido enviar tu solicitud. Comprueba tu conexión e inténtalo de nuevo.',

  /* after sending */
  donePillBooking: 'Solicitud registrada · Paso siguiente opcional',
  donePill: 'Mensaje recibido',
  doneTitle: 'Hemos recibido tu solicitud',
  /** {who} is replaced by the person the visitor books with */
  doneBookingText: 'Tu consulta ya está registrada en PCA. Puedes reservar una sesión con {who} o, si únicamente querías plantear una duda, dejarla enviada sin agendar una reunión.',
  book: 'Reservar asesoramiento',
  finish: 'Finalizar sin reservar',
  calOpened: 'Hemos abierto el calendario en una pestaña nueva. Cuando termines la reserva, recibirás la confirmación por correo.',
  calMissing: 'El calendario de reservas todavía no está conectado. Tu solicitud ya está guardada: te contactaremos para fijar la cita.',
  calInfo: 'Si eliges reservar, verás solo los huecos libres de su calendario. Las segundas citas y los cambios se gestionan desde PCA.',
  doneText: 'Te contactaremos lo antes posible en el teléfono o el correo que nos has dejado.',
  confirmationTo: 'Recibirás una confirmación en',
  thanks: 'Gracias,',
  finishedText: 'Tu consulta queda enviada sin cita. El equipo de PCA la revisará y te responderá lo antes posible.',

  /* "talk on WhatsApp now" box after sending (WhatsAppCta.astro) */
  waTitle: '¿Prefieres hablar ahora por WhatsApp?',
  waText: 'Escríbenos y seguimos la conversación por WhatsApp. El mensaje ya está escrito: solo tienes que enviarlo.',
  waButton: 'Escribir por WhatsApp',
  /** The message the visitor sends. {name} = their first name; {topic} = waTopic, or nothing when the form has no topic. */
  waMessage: 'Hola, soy {name}. Acabo de enviar una solicitud en la web de Peydro Capital Alliance{topic}. ¿Podemos hablar por aquí?',
  /** {topic} = "Giza" or the Business Office department name */
  waTopic: ' sobre {topic}',

  /* short privacy notice inside the form */
  privacy: {
    title: 'Información básica sobre protección de datos',
    controller: 'Responsable',
    purpose: 'Finalidad',
    purposeText: 'Atender tu solicitud, contactarte por teléfono, WhatsApp o correo y, si lo pides, gestionar tu cita.',
    basis: 'Legitimación',
    basisText: 'Tu propia solicitud (art. 6.1.b RGPD).',
    recipients: 'Destinatarios',
    recipientsText: 'No cedemos tus datos a terceros. Algunos proveedores que nos prestan servicio están en EE. UU., con las garantías que exige el RGPD.',
    rights: 'Derechos',
    rightsBefore: 'Acceder, rectificar y suprimir tus datos, y los demás derechos que explicamos en la',
    rightsLink: 'Política de privacidad',
  },
};

const en: typeof es = {
  title: 'Request your free consultation',
  intro: "Leave us your details and, if you like, a note about your enquiry. You don't need to give your company's name.",
  messageLabel: 'Note',
  messagePlaceholder: 'Tell us briefly what you would like advice on…',
  submitLabel: 'Send request',
  sending: 'Sending…',
  bookingWith: 'the specialist',
  backLabel: 'Back',
  homeLabel: 'Back to home',


  firstName: 'First name',
  firstNamePlaceholder: 'Your first name',
  firstNameError: 'Enter your first name.',
  lastName: 'Last name',
  lastNamePlaceholder: 'Your last name',
  lastNameError: 'Enter your last name.',
  email: 'Email',
  emailPlaceholder: 'you@email.com',
  emailError: 'Enter a valid email, for example name@email.com.',
  phone: 'Phone number',
  phoneError: 'Enter a valid phone number, with at least 9 digits.',
  building: 'Building',
  buildingSelect: 'Select your building',
  buildingOption: 'Building',
  buildingError: 'Choose your building.',
  unit: 'Unit number',
  unitPlaceholder: 'e.g. 101',
  unitError: 'Enter your unit number.',
  optional: '(optional)',
  honeypot: 'Website',
  consentBefore: "I've read the",
  consentLink: 'Privacy policy',
  consentAfter: 'and the information about how my data is used, and I agree that PCA may contact me by phone, WhatsApp or email about my request.',
  consentError: 'To send the request you need to accept the privacy policy and agree to be contacted.',
  sendError: "We couldn't send your request. Check your connection and try again.",

  donePillBooking: 'Request received · Optional next step',
  donePill: 'Message received',
  doneTitle: "We've received your request",
  doneBookingText: "Your enquiry is now registered with PCA. You can book a session with {who} or, if you only wanted to ask a question, leave it sent without booking a meeting.",
  book: 'Book a consultation',
  finish: 'Finish without booking',
  calOpened: "We've opened the calendar in a new tab. When you finish booking, you'll get a confirmation by email.",
  calMissing: "The booking calendar isn't connected yet. Your request is already saved: we'll contact you to arrange the meeting.",
  calInfo: "If you choose to book, you'll only see the free slots in their calendar. Follow-up meetings and changes are handled by PCA.",
  doneText: "We'll contact you as soon as possible by phone or at the email you gave us.",
  confirmationTo: "You'll receive a confirmation at",
  thanks: 'Thank you,',
  finishedText: 'Your enquiry has been sent without a meeting. The PCA team will review it and reply as soon as possible.',

  waTitle: 'Would you rather talk on WhatsApp now?',
  waText: "Message us and we'll carry on the conversation on WhatsApp. The message is already written: you just need to send it.",
  waButton: 'Message us on WhatsApp',
  waMessage: "Hi, I'm {name}. I've just sent a request on the Peydro Capital Alliance website{topic}. Can we talk here?",
  waTopic: ' about {topic}',

  privacy: {
    title: 'Basic information on data protection',
    controller: 'Controller',
    purpose: 'Purpose',
    purposeText: 'To handle your request, contact you by phone, WhatsApp or email and, if you ask, manage your appointment.',
    basis: 'Legal basis',
    basisText: 'Your own request (art. 6.1.b GDPR).',
    recipients: 'Recipients',
    recipientsText: "We don't share your data with third parties. Some providers that serve us are in the US, with the safeguards the GDPR requires.",
    rights: 'Rights',
    rightsBefore: 'Access, correct and delete your data, and the other rights we explain in the',
    rightsLink: 'Privacy policy',
  },
};

export const formTexts = { es, en };
