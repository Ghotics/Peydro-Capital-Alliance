/* Everything the lead forms show: department names, buildings and booking links.
   Change a text here and every form and page picks it up.

   The forms:
     Form 1 · Giza            /planificacion-financiera   Irene's form, through the GIZA campaign links (/giza/?c=…)
     Form 2 · Business Office /asesoramiento (+ areas)    QR codes, and "Solicitar asesoramiento" on Ecosistemas
     Form 3 · Quick           /contacto-rapido            only through an outside link
     Form 4 · Contact         /contacto                   on the website: institutional enquiries
     Form 5 · Meeting         /solicitar-reunion          on the website: every "Solicitar reunión" button */

/** Which intake form a lead came from. It is saved with every lead.
    'contact' and 'meeting' need the matching change in the CRM repo (website-intake function + database)
    before they can be saved: until then the server rejects them and the visitor sees the error message. */
export type FormKind = 'giza' | 'business_office' | 'quick' | 'contact' | 'meeting';

/** Reasons offered in the contact and meeting forms. These codes are what gets saved (labels: src/i18n/forms.ts → topics).
    A link can choose one in advance: /solicitar-reunion?motivo=home_office */
export const inquiryTopics = {
  contact: ['business_office', 'home_office', 'giza', 'general'],
  meeting: ['business_office', 'home_office', 'giza', 'other'],
} as const;

/** Small line icons drawn by components/forms/FormIcon.astro */
export type IconName =
  | 'shield' | 'laptop' | 'antenna' | 'megaphone' | 'chat' | 'form' | 'calendar' | 'handshake'
  | 'chip' | 'bolt' | 'trend' | 'stethoscope' | 'microscope' | 'hospital';

/** Renta 92 buildings offered in the Business Office forms. */
export const buildings = ['14', '16', '18'];

/** Cloudflare Turnstile "are you human?" check on every form. Paste the SITE key here (it's public;
    Cloudflare → Turnstile → the widget). Empty = no check. The SECRET key goes only into Supabase
    (TURNSTILE_SECRET_KEY on the website-intake function) — add it AFTER this site key is live. */
export const turnstileSiteKey = '0x4AAAAAAGFtYTS1bmnNUjnr';

/** PCA's line on its campaign material. Shown at the bottom of the Business Office and quick form pages. */
export const claim = 'Personas. Protección. Futuro.';

/** Turn on (true) when WhatsApp alerts are switched on in Supabase (WHATSAPP_* secrets, see the CRM repo's
    docs/whatsapp-setup.md). Lists Meta on the privacy page, because it then receives the lead's name and phone. */
export const whatsappAlerts = false;

/** PCA's WhatsApp number (the one on the owner's phone), digits only with the country code: no +, no spaces.
    After sending the quick form (/contacto-rapido), the visitor gets a "Escribir por WhatsApp" button that opens a chat
    with this number and a message already written with their first name (components/forms/WhatsAppCta.astro).
    Giza and Business Office don't show it.
    Empty ('') = no button. Also lists WhatsApp (Meta) on the privacy page while it is set. */
export const whatsappNumber = '34659113249';

/** Turn on (true) when Telegram alerts are switched on in Supabase (TELEGRAM_* secrets, see the CRM repo's
    docs/telegram-setup.md). Lists Telegram on the privacy page, because it then receives the lead's name and phone. */
export const telegramAlerts = true;

/** Turn on (true) once confirmation emails are switched on in Supabase (RESEND_API_KEY on the
    website-intake function, see the CRM README). While false, the forms don't promise an email. */
export const confirmationEmails = true;

/** The privacy page every form links to (src/pages/privacidad.astro). */
export const privacyHref = '/privacidad';

/** Shown in the side panel of the Business Office forms. */
export const officePerks = [
  'Orientación gratuita y sin compromiso',
  'Atención presencial o telemática',
  'Puedes enviar una consulta sin reservar cita',
];

/* ------------------------------------------------------------------ */
/* Form 2 · Business Office                                            */
/* ------------------------------------------------------------------ */

export interface Area {
  /** Address of the form: /asesoramiento/<slug> */
  slug: string;
  /** Official department name. It must read exactly the same on every screen. */
  name: string;
  /** One line under the name on the landing cards. */
  short: string;
  /** Longer text on the department picker and in the side panel of the form. */
  description: string;
  icon: IconName;
  /** The specialist's public Cal.com booking page, e.g. 'team/pca/tecnologia' or a full https:// link
      (in Cal.com: Event types → the event → "Copy link"). Empty = not connected yet (the button then says so). */
  calLink: string;
  /** Not one of the four departments: the "not sure which one" form. */
  general?: boolean;
}

export const areas: Area[] = [
  {
    slug: 'planificacion-financiera',
    name: 'Protección y Planificación Financiera',
    short: 'Seguros, ahorro e inversión, hipotecas.',
    description: 'Seguros, ahorro e inversión, hipotecas y financiación para empresas, autónomos y particulares.',
    icon: 'shield',
    calLink: 'https://cal.com/peydro-capital-alliance/primera-reunion', // Cal.com account: Irene (same as Giza)
  },
  {
    slug: 'tecnologia',
    name: 'Tecnología y Automatización',
    short: 'Procesos, CRM, IA.',
    description: 'Digitalización de procesos, inteligencia artificial, CRM y herramientas para mejorar la eficiencia de tu empresa.',
    icon: 'laptop',
    calLink: 'https://cal.com/tecnologiapca/primera-reunion', // Cal.com account: Tecnología
  },
  {
    slug: 'telecomunicaciones',
    name: 'Telecomunicaciones y Energía',
    short: 'Telefonía, fibra, luz y gas.',
    description: 'Revisión de contratos, tarifas y consumos para detectar posibles mejoras y oportunidades de ahorro.',
    icon: 'antenna',
    calLink: 'https://cal.com/suministrospca/primera-reunion', // Cal.com account: Suministros
  },
  {
    slug: 'marketing',
    name: 'Marketing y Captación Digital',
    short: 'Estrategia, visibilidad, campañas.',
    description: 'Estrategia, publicidad, redes sociales y sistemas de captación para impulsar la visibilidad y el crecimiento.',
    icon: 'megaphone',
    calLink: 'https://cal.com/marketingpca/primera-reunion', // Cal.com account: Marketing
  },
];

/** "¿No tienes claro qué departamento elegir?" — same fields, PCA picks the department afterwards. */
export const generalArea: Area = {
  slug: 'consulta',
  name: 'Consulta general',
  short: 'Te orientamos hacia el área adecuada.',
  description: 'Cuéntanos tu consulta y el equipo de PCA Business Office te orientará hacia el departamento adecuado.',
  icon: 'chat',
  calLink: '',
  general: true,
};

/** Every page under /asesoramiento/ (the four departments + the general one). */
export const allAreas: Area[] = [...areas, generalArea];

/* ------------------------------------------------------------------ */
/* Form 1 · Giza                                                       */
/* ------------------------------------------------------------------ */

/* The texts of Irene's page (Spanish and English) are in src/i18n/pages/planning.ts */
export const giza = {
  /** Who the visitor books with. */
  specialist: 'Irene',
  /** Irene's public Cal.com booking page. Empty = not connected yet. */
  calLink: 'https://cal.com/peydro-capital-alliance/giza', // Cal.com account: Irene
};

/* ------------------------------------------------------------------ */
/* Form 3 · Quick                                                      */
/* ------------------------------------------------------------------ */

export const quick = {
  eyebrow: 'Peydró Capital Alliance',
  title: 'Hablemos',
  description: 'Déjanos tus datos y un mensaje. Te contactaremos lo antes posible.',
  perks: ['Respuesta rápida', 'Sin compromiso', 'Tus datos solo los ve el equipo de PCA'],
};

/** Campaigns with their own banner in the quick form. The banner replaces the dark side panel when the link carries
    the campaign's code: /contacto-rapido/?c=salud. Codes that start the same way count too (salud-enero, salud-ig…).
    Any other code, or none, shows the normal panel.
    Adding one: put the picture in src/assets/banners/<code>.jpg and describe it here. */
export interface QuickBanner {
  /** Campaign code in the CRM, and name of the picture. */
  code: string;
  /** The words written on the picture, for screen readers and search engines. */
  heading: string;
  text: string;
  /** Short list under the picture. */
  features?: { icon: IconName; label: string }[];
  /** Small print under it. */
  note?: string;
}

export const quickBanners: QuickBanner[] = [
  {
    code: 'salud',
    heading: 'Plan Salud Premium. Más salud. Más tranquilidad.',
    text: 'Un seguro de salud completo con Sanitas, con coberturas más amplias y acceso a servicios exclusivos.',
    features: [
      { icon: 'stethoscope', label: 'Especialistas' },
      { icon: 'microscope', label: 'Pruebas diagnósticas' },
      { icon: 'hospital', label: 'Hospitalización y cirugía' },
      { icon: 'laptop', label: 'Atención digital' },
    ],
    note: 'Coberturas personalizadas, según las condiciones de la póliza.',
  },
  {
    code: 'autonomos',
    heading: '¿Qué es la ILT?',
    text: 'Protección para autónomos: Incapacidad Laboral Temporal.',
  },
];
