// Draft clinical pages and online booking must not switch on by accident.
import assert from 'node:assert/strict';
import { bookingOptions } from '../src/lib/booking.ts';
import { draftsAllowed, isApproved, isPublicHost } from '../src/lib/release.ts';
import { isDraftTreatment, isRefusedTreatmentPath, linkedTreatments, treatmentsFor } from '../src/lib/treatments.ts';

// Add a slug only when a physician has approved that page. This list and the
// approval in treatments.ts must agree.
const APPROVED_SLUGS = [];

const ALL_SLUGS = ['acne-and-acne-scars', 'botox-dysport', 'hair-loss-prp', 'skin-cancer-screening'];
const slugs = (env) => treatmentsFor(env).map(({ slug }) => slug).sort();

assert.deepEqual(slugs({ VERCEL_ENV: 'preview' }), ALL_SLUGS);
for (const SHOW_DRAFTS of [undefined, '', 'false', 'true', '1']) {
  for (const VERCEL_ENV of ['production', 'Production', '', 'staging']) {
    assert.deepEqual(slugs({ VERCEL_ENV, SHOW_DRAFTS }), APPROVED_SLUGS, `${VERCEL_ENV} ${SHOW_DRAFTS}`);
  }
  assert.equal(draftsAllowed({ SHOW_DRAFTS }), SHOW_DRAFTS === 'true');
}
for (const slug of ALL_SLUGS) assert.equal(isDraftTreatment(slug), !APPROVED_SLUGS.includes(slug));

const now = new Date('2027-01-10T12:00:00Z');
assert.equal(isApproved({ physician: 'karlee-novice', date: '2027-01-09' }, now), true);
for (const bad of [
  null,
  undefined,
  {},
  { physician: 'karlee-novice' },
  { physician: 'karlee-novice', date: '' },
  { physician: 'karlee-novice', date: 'soon' },
  { physician: 'karlee-novice', date: '2027-02-31' },
  { physician: 'karlee-novice', date: '2027-01-11' },
  { physician: 'erin-koppelman', date: '2027-01-09' },
  { physician: '', date: '2027-01-09' },
]) {
  let result = false;
  try {
    result = isApproved(bad, now);
  } catch {
    /* A malformed approval must not count as one. */
  }
  assert.equal(result, false, JSON.stringify(bad));
}

for (const host of ['novicegroupderm.com', 'www.novicegroupderm.com', 'NoviceGroupDerm.com:443', 'novicegroupderm.com.', 'www.novicegroupderm.com.:443']) assert(isPublicHost(host));
for (const host of [null, '', 'novicegroupderm.com.example.com', 'novice-group-derm-website.vercel.app']) assert(!isPublicHost(host));

// The real domain pointed at a preview: no spelling of a draft address may open.
for (const slug of ALL_SLUGS) {
  const encoded = `%${slug.charCodeAt(0).toString(16)}${slug.slice(1)}`;
  for (const path of [slug, encoded, slug.replace('-', '%2d'), `${slug}/`, `/${slug}`, `./${slug}`, `${slug};a`, `${slug}/extra`]) {
    const open = APPROVED_SLUGS.includes(slug) && (path === slug || path === `${slug}/`);
    assert.equal(isRefusedTreatmentPath(`/treatments/${path}`, new Headers({ host: 'novicegroupderm.com.' })), !open, path);
    assert.equal(isRefusedTreatmentPath(`/treatments/${path}`, new Headers({ host: 'preview.vercel.app' })), false);
  }
}
assert.equal(isRefusedTreatmentPath('/treatments/hair-loss-prp', new Headers({ host: 'preview.vercel.app', 'x-forwarded-host': 'novicegroupderm.com' })), true);
assert(linkedTreatments.every(({ slug }) => !isDraftTreatment(slug)), 'menus link to a draft');
assert.equal(isRefusedTreatmentPath('/services/cosmetic', new Headers({ host: 'novicegroupderm.com' })), false);

for (const address of [undefined, '', '  ', '/contact', 'http://example.com', 'javascript:alert(1)', 'https://example.com/book']) {
  for (const approved of [undefined, '', 'false', 'TRUE', '1', 'true']) {
    const live = approved === 'true' && address === 'https://example.com/book';
    const booking = bookingOptions(address, approved);
    assert.equal(booking.isLive, live);
    assert.equal(booking.url, live ? address : '/contact');
  }
}

console.log('Release: draft pages, approvals, and online booking stay off until approved.');
