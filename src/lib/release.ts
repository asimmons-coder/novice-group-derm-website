// New clinical pages stay out of production until a physician signs them off.
//
// Two things must both happen before patients see a page:
//   1. Its `approval` in src/lib/treatments.ts names the physician and the date.
//   2. Its slug is added to APPROVED_SLUGS in scripts/test-release.mjs, or
//      `npm test` fails.
//
// Everything here fails closed: an unknown or missing environment hides drafts.

export const approvingPhysicians = ['fred-novice', 'karlee-novice', 'taylor-novice'] as const;

export interface Approval {
  physician: (typeof approvingPhysicians)[number];
  /** The day the physician approved the page text, as YYYY-MM-DD. */
  date: string;
}

type Env = Record<string, string | undefined>;

export function isApproved(approval: Approval | null | undefined, now = new Date()): boolean {
  if (!approval || !approvingPhysicians.includes(approval.physician)) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(approval.date)) return false;
  const day = new Date(`${approval.date}T00:00:00Z`);
  return !Number.isNaN(day.getTime()) && day.toISOString().startsWith(approval.date) && day <= now;
}

/** Vercel previews show drafts. A local build does only with SHOW_DRAFTS=true. */
export function draftsAllowed(env: Env = process.env): boolean {
  if (env.VERCEL_ENV === 'preview' || env.VERCEL_ENV === 'development') return true;
  return env.VERCEL_ENV === undefined && env.SHOW_DRAFTS === 'true';
}

/** True for the address patients use, whatever kind of deployment is behind it. */
export function isPublicHost(host: string | null): boolean {
  return /^(?:www\.)?novicegroupderm\.com\.?(?::\d+)?$/i.test(host ?? '');
}

/** The same check for a request, including one passed along by another proxy. */
export function isPublicRequest(headers: Pick<Headers, 'get'>): boolean {
  const hosts = [headers.get('host'), ...(headers.get('x-forwarded-host') ?? '').split(',')];
  return hosts.some((host) => isPublicHost(host?.trim() ?? null));
}
