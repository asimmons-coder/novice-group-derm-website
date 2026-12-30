// Synthetic data only. Delivery uses a fake fetch, so nothing is ever sent.
import assert from 'node:assert/strict';
import { formatAppointmentEmail, validateAppointment } from '../src/lib/appointment.ts';
import { deliverAppointment, deliveryMode, requestKey } from '../src/lib/appointment-delivery.ts';

const good = {
  requestId: 'test-0000-0001',
  name: 'Test Person',
  phone: '1 (248) 555-0142',
  email: '',
  contactMethod: 'phone',
  patientStatus: 'new',
  visitType: 'medical',
  provider: 'any',
  time: 'morning',
  confirm_url: '',
};
const errors = (change) => {
  const result = validateAppointment({ ...good, ...change });
  return result.ok ? [] : Object.keys(result.errors);
};

const ok = validateAppointment(good);
assert(ok.ok);
assert.equal(ok.request.phone, '(248) 555-0142');
assert.deepEqual(errors({ name: ' ' }), ['name']);
assert.deepEqual(errors({ name: '\u200b\u200b\u200b' }), ['name']);
assert.equal(validateAppointment({ ...good, phone: '248-555-0142 x12' }).request.phone, '(248) 555-0142 ext. 12');
assert.deepEqual(errors({ phone: '' }), ['phone']);
assert.deepEqual(errors({ phone: '555-0142' }), ['phone']);
assert.deepEqual(errors({ contactMethod: 'email' }), ['email']);
assert.deepEqual(errors({ contactMethod: 'email', email: 'nope' }), ['email']);
assert.deepEqual(errors({ contactMethod: 'email', email: 'test@example.com', phone: '' }), []);
assert.deepEqual(errors({ visitType: 'skin cancer' }), ['visitType']);
assert.deepEqual(errors({ provider: 'constructor' }), ['provider']);
assert.deepEqual(errors({ requestId: '<x>' }), ['requestId']);
assert.deepEqual(errors({ name: { a: 1 } }), ['name']);

// Fields nobody asked for never reach the email, and line breaks cannot add lines.
const extra = validateAppointment({ ...good, message: 'private symptom', name: 'Test\r\nBcc: x@example.com' });
assert(extra.ok);
const mail = formatAppointmentEmail(extra.request);
assert(!mail.text.includes('private symptom'));
assert(mail.text.includes('Name: Test Bcc: x@example.com\n'));
assert(!mail.subject.includes('Test'));

const keys = { RESEND_API_KEY: 'fake', CONTACT_FROM_EMAIL: 'site@example.com' };
assert.equal(deliveryMode({}), 'mock');
assert.equal(deliveryMode({ VERCEL_ENV: 'preview', ...keys }), 'mock');
assert.equal(deliveryMode({ VERCEL_ENV: 'preview', APPOINTMENT_DELIVERY: 'live', ...keys }), 'live');
assert.equal(deliveryMode({ VERCEL_ENV: 'production' }), 'off');
assert.equal(deliveryMode({ VERCEL_ENV: 'production', RESEND_API_KEY: 'fake' }), 'off');
assert.equal(deliveryMode({ VERCEL_ENV: 'production', ...keys }), 'live');

const calls = [];
const logged = [];
const realError = console.error;
console.error = (...args) => logged.push(args.join(' '));
const send = (respond) =>
  deliverAppointment(ok.request, 'office@example.com', keys, async (url, init) => {
    calls.push({ url, init });
    return respond();
  });
assert.equal(await send(() => new Response('{}', { status: 200 })), 'sent');
assert.equal(await send(() => new Response('Test Person rejected', { status: 422 })), 'rejected');
assert.equal(await send(() => new Response('{}', { status: 500 })), 'unknown');
assert.equal(await send(() => new Response('{}', { status: 409 })), 'unknown');
assert.equal(await send(() => { throw new Error('Test Person'); }), 'unknown');
console.error = realError;
assert.equal(calls[0].init.headers['Idempotency-Key'], calls[1].init.headers['Idempotency-Key']);
// An unchanged retry is one request. A corrected phone number is a new one.
assert.equal(requestKey(ok.request), requestKey({ ...ok.request }));
assert.notEqual(requestKey(ok.request), requestKey({ ...ok.request, phone: '(248) 555-0143' }));
assert.deepEqual(logged, ['appointment delivery failed 422', 'appointment delivery failed 500', 'appointment delivery failed 409', 'appointment delivery failed network']);

console.log('Appointment: validation, minimization, delivery modes, retries, and log privacy passed.');
