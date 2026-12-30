// Patient-facing numbers, confirmed against the live novicegroupderm.com on
// 2026-12-30: 932-3376 is the voice line and 826-2536 is the text line. This is
// the only place either number may be written; everything else reads site.*.
const voice = { display: '(248) 932-3376', e164: '+12489323376' };
const text = { display: '(248) 826-2536', e164: '+12488262536' };

export const site = {
  name: 'Novice Group Dermatology',
  legal: 'Novice Aesthetics and Dermatology PLLC',
  alternateName: 'Novice Group Derm',
  tagline: 'Skin health, elevated.',
  supportingLine: 'Multiple generations. One standard of care.',
  address: {
    street: '4120 West Maple Road, Suite 206',
    city: 'Bloomfield Hills',
    state: 'MI',
    zip: '48301',
    full: '4120 West Maple Road, Suite 206, Bloomfield Hills, MI 48301',
  },
  phone: voice.display,
  phoneRaw: voice.e164,
  phoneHref: `tel:${voice.e164}`,
  text: text.display,
  textRaw: text.e164,
  smsHref: `sms:${text.e164}`,
  fax: '(248) 932-1046',
  faxRaw: '+12489321046',
  email: 'Skin@novicegroupderm.com',
  payOnline: 'https://novicegroupderm.ema.md/ema/pay/onlinepay',
  googleMaps: 'https://goo.gl/maps/CQcnFPqJiwpAJLcm9',
  googleReviews:
    'https://www.google.com/maps/place/Novice+Group+Dermatology/@42.5451485,-83.2897904,17z/data=!3m1!4b1!4m5!3m4!1s0x8824b85152236455:0xa7284cc56318d9d4',
  mapsEmbed:
    'https://maps.google.com/maps?q=4120+West+Maple+Road+Suite+206+Bloomfield+Hills+MI+48301&output=embed',
  hours: 'Monday-Friday 8:30 AM - 5:00 PM',
  hoursShort: 'Mon-Fri 8:30 - 5:00',
  founded: '1999',
  social: {
    facebook: 'https://www.facebook.com/Novice-Group-Dermatology-105346554710060/',
    instagram: 'https://www.instagram.com/novicegroupderm/',
  },
  affiliations: [
    'Corewell Health William Beaumont University Hospital (Royal Oak)',
    'Corewell Health Trenton Hospital',
  ],
  // Plan-by-plan participation is not published until the office confirms a
  // current list. This sentence matches the policy on the live site.
  insuranceStatement:
    'We participate in most insurance plans. Call the office with your plan name and we will check it before your visit.',
  // Coordinates of the street address (US Census geocoder).
  geo: { latitude: 42.544832, longitude: -83.285957 },
  url: 'https://novicegroupderm.com',
};

export const navLinks = [
  { label: 'Our Story', href: '/our-story' },
  { label: 'Services', href: '/services' },
  { label: 'Skin Shop', href: '/skin-shop' },
  { label: 'Patient Resources', href: '/patient-resources' },
  { label: 'Contact', href: '/contact' },
];

export const services = [
  {
    slug: 'medical-dermatology',
    name: 'Medical Dermatology',
    short: 'Medical',
    accent: 'sage' as const,
    blurb:
      'From eczema to skin cancer screenings, the foundation of our practice is rigorous, evidence-based medical care.',
  },
  {
    slug: 'cosmetic-aesthetics',
    name: 'Cosmetic & Aesthetics',
    short: 'Cosmetic',
    accent: 'blush' as const,
    blurb:
      'Three decades of injection artistry. Subtle, natural results from one of the most experienced cosmetic dermatologists practicing today.',
  },
  {
    slug: 'surgical-dermatology',
    name: 'Surgical Dermatology',
    short: 'Surgical',
    accent: 'charcoal' as const,
    blurb:
      'Mohs coordination, skin cancer surgery, and mole and cyst removal, planned with the cosmetic result in mind.',
  },
  {
    slug: 'dermatopathology',
    name: 'Dermatopathology',
    short: 'Pathology',
    accent: 'gold' as const,
    blurb:
      'Biopsy slides are processed by a lab, then read by Dr. Fred or Dr. Taylor, who are both trained in dermatopathology as well as dermatology.',
  },
];

export const providers = [
  {
    slug: 'fred-novice',
    legacyAnchor: 'bio_frednovice',
    name: 'Dr. Fred M. Novice, MD',
    postNominals: 'MD, FAAD, FRCPC',
    role: 'Board-Certified Dermatologist & Dermatopathologist',
    badge: '30+ years',
    badgeLabel: 'Botox and filler experience',
    headline: 'Cosmetic injections, skin cancer, and dermatopathology.',
    bio: 'Dr. Fred Novice is board-certified in dermatology and dermatopathology. Originally from Toronto, he earned his medical degree at the University of Toronto, completed his dermatology residency at Henry Ford Hospital, where he was selected as chief resident, and then a dermatopathology fellowship at the University of Oklahoma Health Sciences Center. He has more than 30 years of experience with Botox and filler injections and has trained colleagues in advanced injection techniques.',
    credentials: [
      'MD, University of Toronto',
      'Clinical dermatology and dermatopathology fellowship, McMaster University Medical Center',
      'Dermatology residency, Henry Ford Hospital (chief resident)',
      'Dermatopathology fellowship, University of Oklahoma Health Sciences Center',
      'Board-certified in dermatology and in dermatopathology',
      'Fellow, American Academy of Dermatology',
      'Fellow, Royal College of Physicians and Surgeons of Canada',
      'Author, Handbook of Genetic Skin Disorders (WB Saunders, 1994)',
      'Selected for Styleline magazine\u2019s Metro Detroit\u2019s Best Dermatologists section in multiple years',
    ],
    specialties: ['Botox and Dysport', 'Dermal fillers', 'Skin cancer', 'Dermatopathology'],
    services: ['cosmetic-aesthetics', 'dermatopathology', 'surgical-dermatology'],
    schemaType: 'Physician' as const,
  },
  {
    slug: 'karlee-novice',
    legacyAnchor: 'bio_karleenovice',
    name: 'Dr. Karlee D. Novice, MD',
    postNominals: 'MD, FAAD',
    role: 'Board-Certified Dermatologist',
    badge: 'Board-certified',
    badgeLabel: 'Fellow, American Academy of Dermatology',
    headline: 'General, procedural, and cosmetic dermatology for all ages.',
    bio: 'Dr. Karlee Novice is a board-certified dermatologist who sees patients of all ages. She earned her medical degree at Loyola Stritch School of Medicine and completed her dermatology residency at Henry Ford Hospital, where she was selected as chief resident. Her work includes complex medical dermatology, skin cancer surgery, ear lobe repair, nail procedures, cosmetic injections, lasers and light sources, acne scar treatments, and hair loss treatments.',
    credentials: [
      'Graduated magna cum laude, Lehigh University',
      'MD cum laude, Loyola Stritch School of Medicine (distinction in research and scholarly activity)',
      'Preliminary year in internal medicine, Loyola University Medical Center',
      'Dermatology residency, Henry Ford Hospital (chief resident)',
      'Board-certified in dermatology',
      'Fellow, American Academy of Dermatology',
      'Member, American Society for Dermatologic Surgery',
      'Published in multiple peer-reviewed journals',
    ],
    specialties: ['Medical dermatology', 'Skin cancer surgery', 'Acne scars and hair loss', 'Cosmetic injections'],
    services: ['medical-dermatology', 'surgical-dermatology', 'cosmetic-aesthetics'],
    schemaType: 'Physician' as const,
  },
  {
    slug: 'taylor-novice',
    legacyAnchor: 'bio_taylornovice',
    name: 'Dr. Taylor Novice, MD, MBA',
    postNominals: 'MD, MBA, FAAD',
    // The live site describes board certification in dermatology and fellowship
    // training in dermatopathology. Do not upgrade the second to "board-certified"
    // without confirmation from Dr. Taylor.
    role: 'Board-Certified Dermatologist & Fellowship-Trained Dermatopathologist',
    badge: 'Fellowship-trained',
    badgeLabel: 'Dermatopathology, University of Michigan',
    headline: 'General, procedural, and cosmetic dermatology, with fellowship training in dermatopathology.',
    bio: 'Dr. Taylor Novice is a board-certified dermatologist and fellowship-trained dermatopathologist. She earned her medical degree at the University of Michigan and an MBA at the Ross School of Business with a focus on healthcare innovation. At Henry Ford Hospital she served as academic chief resident and received the Outstanding Resident Award, given to the top resident across the health system, before a dermatopathology fellowship at the University of Michigan. Her work includes skin cancer surgery, acne treatment, hair loss procedures, and cosmetic treatments.',
    credentials: [
      'Graduated summa cum laude, Duke University (Phi Beta Kappa)',
      'MD, University of Michigan Medical School (Alpha Omega Alpha)',
      'MBA, University of Michigan Ross School of Business (healthcare innovation)',
      'Dermatology residency, Henry Ford Hospital (academic chief resident)',
      'Outstanding Resident Award, Henry Ford Health System',
      'Dermatopathology fellowship, University of Michigan',
      'Board-certified in dermatology; Fellow, American Academy of Dermatology',
      'Member, American Society for Dermatologic Surgery and American Society of Dermatopathology',
    ],
    specialties: ['Medical dermatology', 'Dermatopathology', 'Skin cancer surgery', 'Acne and hair loss'],
    services: ['medical-dermatology', 'dermatopathology', 'surgical-dermatology', 'cosmetic-aesthetics'],
    schemaType: 'Physician' as const,
  },
  {
    slug: 'erin-koppelman',
    legacyAnchor: 'bio_erinkoppelman',
    name: 'Erin Koppelman, MSN, APRN, NP-C',
    postNominals: 'MSN, APRN, NP-C',
    role: 'Board-Certified Nurse Practitioner',
    badge: 'Board-certified',
    badgeLabel: 'Nurse practitioner',
    headline: 'Hospital-trained nurse practitioner with a long-standing interest in dermatology.',
    bio: 'Erin Koppelman is a board-certified nurse practitioner who earned a Bachelor of Science in Nursing at the University of Michigan and a Master of Science in Nursing in Adult Primary Care at Wayne State University. Before specializing in dermatology, Erin practiced hospital-based medicine in cardiology and intensive care.',
    credentials: [
      'BSN, University of Michigan School of Nursing (2005)',
      'MSN in Adult Primary Care, Wayne State University (2012)',
      'Board-certified nurse practitioner (NP-C)',
      'Member, American Academy of Nurse Practitioners',
      'Member, Michigan Council of Nurse Practitioners',
      'Member, National Academy of Dermatology Nurse Practitioners',
    ],
    specialties: ['General dermatology'],
    services: ['medical-dermatology'],
    schemaType: 'Nurse' as const,
  },
];

export const stats = [
  { value: '30+', label: 'Years Botox Experience', sublabel: 'Dr. Fred Novice' },
  { value: '3', label: 'Board-Certified Dermatologists', sublabel: 'One family' },
  { value: '2', label: 'Trained in Dermatopathology', sublabel: 'Dr. Fred and Dr. Taylor' },
  { value: '1999', label: 'Practice founded', sublabel: 'Bloomfield Hills' },
];

// Online booking. To switch every "Book Online" button from the contact form to
// real online scheduling, set NEXT_PUBLIC_BOOKING_URL to the ModMed EMA
// self-scheduling URL (in Vercel project env, or a local .env.local). Until that
// URL exists, Book Online routes to the contact page rather than a dead end.
const bookingUrlRaw = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
export const booking = {
  url: bookingUrlRaw || '/contact',
  isLive: Boolean(bookingUrlRaw),
  external: Boolean(bookingUrlRaw && /^https?:\/\//.test(bookingUrlRaw)),
  cta: bookingUrlRaw ? 'Book Online' : 'Request an Appointment',
};

// FAQ surfaced on the homepage and emitted there as FAQPage schema. Answers are
// limited to facts on the live site or confirmed practice details above.
export const faqs = [
  {
    q: 'How do I make an appointment?',
    a: `Call ${site.phone} during office hours, or send a request from the contact page. A request is not a confirmed appointment until our staff contacts you with a date and time.`,
  },
  {
    q: 'Do you offer Botox and fillers?',
    a: 'Yes. We offer Botox, Dysport, and dermal fillers from the Juvederm and Restylane lines. Dr. Fred Novice has more than 30 years of experience with Botox and filler injections, and Dr. Karlee and Dr. Taylor also provide cosmetic injections.',
  },
  {
    q: 'Do you do skin cancer screenings?',
    a: 'Yes. Skin cancer surveillance and the surgical removal of skin cancers are part of our practice. When Mohs surgery is the right next step, we coordinate it with an outside surgeon.',
  },
  {
    q: 'Who are the providers at Novice Group Dermatology?',
    a: 'Dr. Fred Novice, Dr. Karlee Novice, and Dr. Taylor Novice are board-certified dermatologists. Erin Koppelman, MSN, APRN, NP-C, is a board-certified nurse practitioner. Dr. Fred practices with his two daughters.',
  },
  {
    q: 'What is dermatopathology, and why does it matter?',
    a: 'Dermatopathology is the diagnosis of skin disease under the microscope. After a lab processes the slides, Dr. Fred or Dr. Taylor reads them, so the diagnosis is made by a doctor who also practices clinical dermatology.',
  },
  {
    q: 'What insurance do you accept?',
    a: site.insuranceStatement,
  },
  {
    q: 'Where are you located and what are your hours?',
    a: `We are at ${site.address.full}. Office hours are Monday through Friday, 8:30 AM to 5:00 PM. Hours may vary, so please call before a special trip.`,
  },
  {
    q: 'How do I get results or ask a question?',
    a: `Call the office at ${site.phone}. You can also text ${site.text} for scheduling questions. Please do not send medical details or photos by text or email. Bills can be paid through the Pay Online link.`,
  },
];
