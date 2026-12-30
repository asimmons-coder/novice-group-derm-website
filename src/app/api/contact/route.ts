import { NextResponse } from 'next/server';
import { validateAppointment } from '@/lib/appointment';
import { deliverAppointment, deliveryMode, requestKey } from '@/lib/appointment-delivery';
import { isPublicHost } from '@/lib/release';
import { site } from '@/lib/site';

export const runtime = 'nodejs';

const MAX_BODY = 4_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 30;
const MAX_REQUESTS = 5;

// Per-instance limits. They slow a simple script down; the Vercel firewall rule
// in the launch checklist is what covers all instances.
const attempts = new Map<string, number[]>();
const accepted = new Map<string, number>();

function prune(now: number) {
  for (const [key, times] of attempts) if (now - times[times.length - 1] > WINDOW_MS) attempts.delete(key);
  for (const [key, time] of accepted) if (now - time > WINDOW_MS) accepted.delete(key);
}

// Mistakes and repeats count only toward the higher limit, because an office or
// a mobile carrier can put many people behind one address.
function rateLimited(key: string, max: number, now: number) {
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  attempts.set(key, recent);
  return recent.length > max;
}

function reply(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

const callUs = `Please call the office at ${site.phone}.`;

export async function POST(request: Request) {
  // Test mode discards requests, so it must never answer on the real address.
  const mode = deliveryMode();
  if (mode === 'off' || (mode === 'mock' && isPublicHost(request.headers.get('host')))) return reply(503, { ok: false, error: `Online requests are not available. ${callUs}` });

  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  let originHost: string | null = null;
  try {
    originHost = origin ? new URL(origin).host : null;
  } catch {
    /* A malformed origin is treated as foreign. */
  }
  if (origin && originHost !== host) return reply(403, { ok: false, error: callUs });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { ok: false, error: callUs });

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('shape');
    body = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { ok: false, error: `Something went wrong. ${callUs}` });
  }

  // Honeypot. A person whose browser filled it must not be told the request went
  // through, so this fails out loud instead of pretending to succeed.
  const trap = body.confirm_url;
  if (typeof trap === 'string' ? trap.trim() : trap != null) {
    return reply(400, { ok: false, error: `We could not send this request. ${callUs}` });
  }

  const now = Date.now();
  prune(now);
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const tooMany = () => reply(429, { ok: false, error: `Too many requests. ${callUs}` });
  if (rateLimited(`attempt:${ip}`, MAX_ATTEMPTS, now)) return tooMany();

  const result = validateAppointment(body);
  if (!result.ok) return reply(400, { ok: false, error: 'Check the highlighted fields.', fields: result.errors });

  const key = requestKey(result.request);
  if (accepted.has(key)) return reply(200, { ok: true, mode, duplicate: true });
  if (rateLimited(`request:${ip}`, MAX_REQUESTS, now)) return tooMany();

  if (mode === 'live') {
    const delivery = await deliverAppointment(result.request, site.email);
    if (delivery === 'rejected') return reply(502, { ok: false, error: `Your request was not sent. ${callUs}` });
    if (delivery === 'unknown') {
      return reply(502, { ok: false, error: `We could not confirm that your request was sent. ${callUs}` });
    }
  }

  accepted.set(key, now);
  return reply(200, { ok: true, mode });
}
