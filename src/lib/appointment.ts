// Shared by the form, the API route, and scripts/test-appointment.mjs.
//
// Data minimization: there is no free-text field and no question about symptoms,
// diagnosis, insurance, or date of birth. Every answer except name and contact
// details comes from a fixed list, so a patient cannot send clinical details by
// accident. Clinical questions go to the phone.
export const visitTypes = {
  medical: 'Medical visit',
  cosmetic: 'Cosmetic consultation',
  other: 'Something else',
} as const;

export const patientStatuses = { new: 'New patient', returning: 'Returning patient' } as const;

export const contactMethods = { phone: 'Phone call', email: 'Email' } as const;

export const timePreferences = { any: 'Any time', morning: 'Morning', afternoon: 'Afternoon' } as const;

export const providerPreferences = {
  any: 'First available',
  'fred-novice': 'Dr. Fred Novice',
  'karlee-novice': 'Dr. Karlee Novice',
  'taylor-novice': 'Dr. Taylor Novice',
  'erin-koppelman': 'Erin Koppelman, NP-C',
} as const;

export interface AppointmentRequest {
  requestId: string;
  name: string;
  phone: string;
  email: string;
  contactMethod: keyof typeof contactMethods;
  patientStatus: keyof typeof patientStatuses;
  visitType: keyof typeof visitTypes;
  provider: keyof typeof providerPreferences;
  time: keyof typeof timePreferences;
}

export type FieldErrors = Partial<Record<keyof AppointmentRequest, string>>;

export type ValidationResult =
  | { ok: true; request: AppointmentRequest }
  | { ok: false; errors: FieldErrors };

const EMAIL_RE = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/;
const ID_RE = /^[a-zA-Z0-9-]{8,64}$/;

// Drops invisible characters and collapses control characters and line breaks so a value cannot add lines or
// headers to the email.
function line(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '').replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

function pick<T extends object>(options: T, value: unknown): keyof T | null {
  return typeof value === 'string' && Object.hasOwn(options, value) ? (value as keyof T) : null;
}

export function normalizePhone(value: string): string | null {
  const extension = value.match(/(?:extension|ext\.?|x|#)\s*(\d{1,6})\s*$/i);
  const main = extension ? value.slice(0, extension.index) : value;
  const digits = main.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  if (!/^[2-9]\d{9}$/.test(digits)) return null;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}${extension ? ` ext. ${extension[1]}` : ''}`;
}

export function validateAppointment(input: Record<string, unknown>): ValidationResult {
  const errors: FieldErrors = {};
  const name = line(input.name, 80);
  const rawPhone = line(input.phone, 40);
  const email = line(input.email, 200);
  const phone = rawPhone ? normalizePhone(rawPhone) : '';
  const contactMethod = pick(contactMethods, input.contactMethod);
  const patientStatus = pick(patientStatuses, input.patientStatus);
  const visitType = pick(visitTypes, input.visitType);
  const provider = pick(providerPreferences, input.provider ?? 'any');
  const time = pick(timePreferences, input.time ?? 'any');
  const requestId = line(input.requestId, 64);

  if (name.length < 2 || !/\p{L}/u.test(name)) errors.name = 'Enter your name';
  if (!contactMethod) errors.contactMethod = 'Choose how we should reach you';
  if (phone === null) errors.phone = 'Enter a 10-digit phone number';
  else if (contactMethod === 'phone' && !phone) errors.phone = 'Enter a phone number so we can call you';
  if (email && !EMAIL_RE.test(email)) errors.email = 'Enter a valid email address';
  else if (contactMethod === 'email' && !email) errors.email = 'Enter an email address so we can write to you';
  if (!patientStatus) errors.patientStatus = 'Tell us if you have been here before';
  if (!visitType) errors.visitType = 'Choose a type of visit';
  if (!provider) errors.provider = 'Choose from the list';
  if (!time) errors.time = 'Choose from the list';
  if (!ID_RE.test(requestId)) errors.requestId = 'Reload the page and try again';

  if (Object.keys(errors).length || !contactMethod || !patientStatus || !visitType || !provider || !time) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    request: { requestId, name, phone: phone ?? '', email, contactMethod, patientStatus, visitType, provider, time },
  };
}

// The subject line is generic on purpose: subjects show up in notifications.
export function formatAppointmentEmail(request: AppointmentRequest) {
  return {
    subject: 'New appointment request from the website',
    text: [
      'A visitor asked for an appointment. Nothing has been scheduled yet.',
      '',
      `Name: ${request.name}`,
      `Contact by: ${contactMethods[request.contactMethod]}`,
      `Phone: ${request.phone || 'Not provided'}`,
      `Email: ${request.email || 'Not provided'}`,
      `Patient: ${patientStatuses[request.patientStatus]}`,
      `Visit: ${visitTypes[request.visitType]}`,
      `Provider: ${providerPreferences[request.provider]}`,
      `Time of day: ${timePreferences[request.time]}`,
      '',
      `Reference: ${request.requestId}`,
    ].join('\n'),
  };
}
