import { NextResponse } from 'next/server';
import { validateAppointment } from '@/lib/appointment';
import { deliverAppointment, deliveryMode } from '@/lib/appointment-delivery';
import { site } from '@/lib/site';

export const runtime = 'nodejs';

const MAX_BODY = 4_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Per-instance limits. They slow a simple script down; the Vercel firewall rule
// in the launch checklist is what covers all instances.
const attempts = new Map<string, number[]>();
const accepted = new Map<string, number>();

function prune(now: number) {
  for (const [key, times] of attempts) if (now - times[times.length - 1] > WINDOW_MS) attempts.delete(key);
  for (const [key, time] of accepted) if (now - time > WINDOW_MS) accepted.delete(key);
}

function rateLimited(ip: string, now: number) {
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function reply(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

const callUs = `Please call the office at ${site.phone}.`;

export async function POST(request: Request) {
  const mode = deliveryMode();
  if (mode === 'off') return reply(503, { ok: false, error: `Online requests are not available. ${callUs}` });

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
  if (typeof body.confirm_url === 'string' && body.confirm_url.trim()) {
    return reply(400, { ok: false, error: `We could not send this request. ${callUs}` });
  }

  const now = Date.now();
  prune(now);
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (rateLimited(ip, now)) {
    return reply(429, { ok: false, error: `Too many requests. ${callUs}` });
  }

  const result = validateAppointment(body);
  if (!result.ok) return reply(400, { ok: false, error: 'Check the highlighted fields.', fields: result.errors });

  const { requestId } = result.request;
  if (accepted.has(requestId)) return reply(200, { ok: true, mode, duplicate: true });

  if (mode === 'live' && !(await deliverAppointment(result.request, site.email))) {
    return reply(502, { ok: false, error: `Your request was not sent. ${callUs}` });
  }

  accepted.set(requestId, now);
  return reply(200, { ok: true, mode });
}
