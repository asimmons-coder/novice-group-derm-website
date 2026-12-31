import { createHash } from 'node:crypto';
import { formatAppointmentEmail, type AppointmentRequest } from './appointment.ts';
import { isPublicHost } from './release.ts';

// live: email goes to the practice. Needs APPOINTMENT_DELIVERY=live, spelled
//       exactly, plus a RESEND_API_KEY and CONTACT_FROM_EMAIL that are at least
//       the right shape. Only a real test send can show that they work.
// mock: APPOINTMENT_DELIVERY=mock. Accepted and discarded, for testing. Never
//       available in production, where a patient could lose a request.
// off:  everything else, in every environment. The page shows phone and text
//       options instead of a form, and the API refuses requests.
export type DeliveryMode = 'live' | 'mock' | 'off';

type Env = Record<string, string | undefined>;

// Catches a placeholder or a value pasted into the wrong setting, so the page
// shows phone and text instead of a form that cannot send.
const keyShape = /^re_[A-Za-z0-9_]{8,}$/;
const address = String.raw`[^\s@<>,;"]+@[^\s@<>,;"]+\.[A-Za-z]{2,}`;
const senderShape = new RegExp(`^(?:${address}|[^<>\\r\\n]+<${address}>)$`);

function hasUsableCredentials(env: Env) {
  return (
    keyShape.test(env.RESEND_API_KEY?.trim() ?? '') &&
    senderShape.test(env.CONTACT_FROM_EMAIL?.trim() ?? '')
  );
}

export function deliveryMode(env: Env = process.env): DeliveryMode {
  if (env.APPOINTMENT_DELIVERY === 'live') {
    return hasUsableCredentials(env) ? 'live' : 'off';
  }
  if (env.APPOINTMENT_DELIVERY === 'mock' && env.VERCEL_ENV !== 'production') return 'mock';
  return 'off';
}

// Test mode discards requests, so it is off on the address patients use, even
// if that address is pointed at a preview deployment.
export function deliveryModeFor(headers: Pick<Headers, 'get'>, env: Env = process.env): DeliveryMode {
  const mode = deliveryMode(env);
  if (mode !== 'mock') return mode;
  const hosts = [headers.get('host'), ...(headers.get('x-forwarded-host') ?? '').split(',')];
  return hosts.some((host) => isPublicHost(host?.trim() ?? null)) ? 'off' : 'mock';
}

// Same id and same answers: one request. Same id with different answers: a
// correction, which must reach the office.
export function requestKey(request: AppointmentRequest): string {
  const digest = createHash('sha256').update(JSON.stringify(request)).digest('hex').slice(0, 24);
  return `appointment-${request.requestId}-${digest}`;
}

// unknown: the provider may have accepted the email, so nobody is told that it
// was not sent.
export type DeliveryResult = 'sent' | 'rejected' | 'unknown';

export async function deliverAppointment(
  request: AppointmentRequest,
  to: string,
  env: Env = process.env,
  fetcher: typeof fetch = fetch,
): Promise<DeliveryResult> {
  const { subject, text } = formatAppointmentEmail(request);
  try {
    const response = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY?.trim()}`,
        'Content-Type': 'application/json',
        // The provider drops a repeat with the same key, so a retry after a
        // dropped connection does not create a second request.
        'Idempotency-Key': requestKey(request),
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL?.trim(),
        to: [to],
        ...(request.email ? { reply_to: request.email } : {}),
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    // Status only. Never log the request or the provider's response body.
    if (!response.ok) console.error('appointment delivery failed', response.status);
    if (response.ok) return 'sent';
    return response.status >= 500 || response.status === 409 ? 'unknown' : 'rejected';
  } catch {
    console.error('appointment delivery failed', 'network');
    return 'unknown';
  }
}
