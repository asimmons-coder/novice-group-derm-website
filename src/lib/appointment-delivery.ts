import { createHash } from 'node:crypto';
import { formatAppointmentEmail, type AppointmentRequest } from './appointment.ts';

// live: email goes to the practice. Needs APPOINTMENT_DELIVERY=live, spelled
//       exactly, plus RESEND_API_KEY and CONTACT_FROM_EMAIL.
// mock: APPOINTMENT_DELIVERY=mock. Accepted and discarded, for testing. Never
//       available in production, where a patient could lose a request.
// off:  everything else, in every environment. The page shows phone and text
//       options instead of a form, and the API refuses requests.
export type DeliveryMode = 'live' | 'mock' | 'off';

type Env = Record<string, string | undefined>;

export function deliveryMode(env: Env = process.env): DeliveryMode {
  if (env.APPOINTMENT_DELIVERY === 'live') {
    return env.RESEND_API_KEY?.trim() && env.CONTACT_FROM_EMAIL?.trim() ? 'live' : 'off';
  }
  if (env.APPOINTMENT_DELIVERY === 'mock' && env.VERCEL_ENV !== 'production') return 'mock';
  return 'off';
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
