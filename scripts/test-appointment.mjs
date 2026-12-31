// Synthetic data only. Delivery uses a fake fetch, so nothing is ever sent.
import assert from 'node:assert/strict';
import { formatAppointmentEmail, validateAppointment } from '../src/lib/appointment.ts';
import { deliverAppointment, deliveryMode, deliveryModeFor, requestKey } from '../src/lib/appointment-delivery.ts';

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

const keys = { RESEND_API_KEY: 're_synthetic_test_value', CONTACT_FROM_EMAIL: 'site@example.com' };

// Every combination of environment, switch, and credentials. Email goes out only
// with the exact word live and both credentials. Credentials alone do nothing.
// Placeholders and values pasted into the wrong setting count as missing.
const apiKeys = [undefined, '', '  ', 'set', 'your-api-key', 're_', 're_short', 're_has a space', `x${keys.RESEND_API_KEY}`, keys.CONTACT_FROM_EMAIL, keys.RESEND_API_KEY, ` ${keys.RESEND_API_KEY} `];
const senders = [undefined, '', '  ', 'set', 'site@', 'site@example', 'a@example.com, b@example.com', 'Site <site@example.com', keys.RESEND_API_KEY, keys.CONTACT_FROM_EMAIL, 'Novice Site <site@example.com>'];
const goodKeys = apiKeys.slice(-2);
const goodSenders = senders.slice(-2);
let combinations = 0;
for (const VERCEL_ENV of [undefined, '', 'development', 'preview', 'production', 'Production']) {
  for (const APPOINTMENT_DELIVERY of [undefined, '', 'off', 'mock', 'live', 'LIVE', ' live ', 'true', '1']) {
    for (const RESEND_API_KEY of apiKeys) {
      for (const CONTACT_FROM_EMAIL of senders) {
        const env = { VERCEL_ENV, APPOINTMENT_DELIVERY, RESEND_API_KEY, CONTACT_FROM_EMAIL };
        let expected = 'off';
        if (APPOINTMENT_DELIVERY === 'live' && goodKeys.includes(RESEND_API_KEY) && goodSenders.includes(CONTACT_FROM_EMAIL)) expected = 'live';
        if (APPOINTMENT_DELIVERY === 'mock' && VERCEL_ENV !== 'production') expected = 'mock';
        assert.equal(deliveryMode(env), expected, JSON.stringify(env));
        combinations += 1;
      }
    }
  }
}
assert.equal(combinations, 7128);
// The reported defect, written out.
assert.equal(deliveryMode({ VERCEL_ENV: 'production', APPOINTMENT_DELIVERY: 'off', ...keys }), 'off');
assert.equal(deliveryMode({ VERCEL_ENV: 'production', ...keys }), 'off');
assert.equal(deliveryMode({}), 'off');

// The real domain never gets test mode, whichever header carries the address.
// Live and off do not depend on the address.
const mock = { VERCEL_ENV: 'preview', APPOINTMENT_DELIVERY: 'mock' };
const preview = 'novice-preview.vercel.app';
for (const real of ['novicegroupderm.com', 'www.novicegroupderm.com', 'NoviceGroupDerm.com:443', 'novicegroupderm.com.']) {
  for (const headers of [{ host: real }, { host: preview, 'x-forwarded-host': real }, { host: real, 'x-forwarded-host': preview }, { host: preview, 'x-forwarded-host': `${preview}, ${real}` }]) {
    assert.equal(deliveryModeFor(new Headers(headers), mock), 'off', JSON.stringify(headers));
  }
  assert.equal(deliveryModeFor(new Headers({ host: real }), { APPOINTMENT_DELIVERY: 'live', ...keys }), 'live');
  assert.equal(deliveryModeFor(new Headers({ host: real }), {}), 'off');
}
for (const headers of [{ host: preview }, { host: 'localhost:3000' }, { host: 'novicegroupderm.com.example.com' }]) {
  assert.equal(deliveryModeFor(new Headers(headers), mock), 'mock');
}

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
