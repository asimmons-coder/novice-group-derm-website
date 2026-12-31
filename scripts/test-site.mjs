// Runs against a built site: BASE_URL=http://localhost:3100 npm run test:site
// Checks legacy redirects, printed-link anchors, metadata, structured data,
// internal links, and search controls. REPORT=path writes the redirect table.
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import http from 'node:http';
import {
  legacyCategoryMap,
  legacyProductMap,
  legacyUnlistedProducts,
} from '../src/lib/legacy-redirects.ts';

const base = process.env.BASE_URL ?? 'http://localhost:3100';
const origin = 'https://novicegroupderm.com';
const problems = [];
const check = (condition, message) => condition || problems.push(message);
const headers = process.env.BYPASS ? { 'x-vercel-protection-bypass': process.env.BYPASS } : {};

async function pool(items, worker, size = 8) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => {
    while (queue.length) await worker(queue.shift());
  }));
}

async function follow(path) {
  let url = new URL(path, base);
  const statuses = [];
  for (let hop = 0; hop < 6; hop += 1) {
    const response = await fetch(url, { redirect: 'manual', headers });
    statuses.push(response.status);
    const location = response.headers.get('location');
    if (response.status < 300 || response.status >= 400 || !location) {
      return { statuses, url, hops: hop, html: await response.text() };
    }
    const next = new URL(location, url);
    if (!next.hash) next.hash = url.hash;
    url = next;
  }
  return { statuses, url, hops: 6, html: '' };
}

// 1. Every public WordPress address, plus the anchors printed on QR materials.
const expected = {
  '/': '/',
  '/about/': '/our-story',
  '/about/#bio_frednovice': '/our-story#bio_frednovice',
  '/about/#bio_karleenovice': '/our-story#bio_karleenovice',
  '/about/#bio_taylornovice': '/our-story#bio_taylornovice',
  '/about/#bio_erinkoppelman': '/our-story#bio_erinkoppelman',
  '/services/': '/services',
  '/services/#genderm': '/services#genderm',
  '/services/#cosmetic': '/services#cosmetic',
  '/services/#surgical': '/services#surgical',
  '/services/#dermatopathology': '/services#dermatopathology',
  '/visit/': '/contact',
  '/visit/#policies': '/contact#policies',
  // Written out by hand because these two old slugs name the wrong product.
  '/product/tns-advanced-serum/': '/skin-shop/scar-recovery-gel-with-centelline',
  '/product/revision-teamine-eye-complex-copy/': '/skin-shop/total-defense-repair-spf-34',
  '/visit/?utm_source=qr': '/contact?utm_source=qr',
  '/shop/': '/skin-shop',
  '/shop-page-custom/': '/skin-shop',
  '/my-cart/': '/skin-shop',
  '/checkout/': '/skin-shop/orders',
  '/my-account/': '/skin-shop/orders',
  '/my-account/lost-password/': '/skin-shop/orders',
  '/author/admin/': '/blog',
  '/wp-content/uploads/2025/12/PatientForms_NoviceGroup_2026.pdf': '/forms/PatientForms_NoviceGroup_2026.pdf',
  ...Object.fromEntries(Object.entries(legacyProductMap).map(([a, b]) => [`/product/${a}/`, `/skin-shop/${b}`])),
  ...Object.fromEntries(legacyUnlistedProducts.map((a) => [`/product/${a}/`, '/skin-shop/orders#not-listed'])),
  ...Object.fromEntries(Object.entries(legacyCategoryMap).map(([a, b]) => [`/product-category/${a}/`, `/skin-shop/category/${b}`])),
};

const rows = [];
await pool(Object.entries(expected), async ([from, to]) => {
  const result = await follow(from);
  const landed = `${result.url.pathname}${result.url.search}${result.url.hash}`;
  const anchor = result.url.hash.slice(1);
  const anchorOk = !anchor || result.html.includes(`id="${anchor}"`);
  check(landed === to, `${from} landed on ${landed}, expected ${to}`);
  check(result.statuses.at(-1) === 200, `${from} ended in ${result.statuses.join(' > ')}`);
  check(result.hops <= 1, `${from} took ${result.hops} hops`);
  check(anchorOk, `${from}: no element with id ${anchor}`);
  rows.push([from, landed, result.statuses.join(' > '), result.hops, anchor ? (anchorOk ? 'found' : 'MISSING') : '']);
});
if (process.env.REPORT) {
  const table = [['Old address', 'New address', 'Statuses', 'Hops', 'Anchor'], ...rows.sort((a, b) => a[0].localeCompare(b[0]))];
  writeFileSync(process.env.REPORT, table.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n') + '\n');
}

// Capital letters worked on WordPress. The slash may cost one extra hop here.
for (const [from, to] of [['/SERVICES/', '/services'], ['/Services/#cosmetic', '/services#cosmetic'], ['/ABOUT/', '/our-story'], ['/Skin-Shop/Orders?a=B', '/skin-shop/orders?a=B']]) {
  const result = await follow(from);
  const landed = `${result.url.pathname}${result.url.search}${result.url.hash}`;
  check(landed === to && result.statuses.at(-1) === 200 && result.hops <= 2, `${from} landed on ${landed} (${result.statuses.join(' > ')})`);
}

// 2. Unknown addresses must be real 404s.
for (const path of ['/no-such-page', '/skin-shop/no-such-product', '/providers/nobody', '/no-such/photo.jpg']) {
  check((await follow(path)).statuses.at(-1) === 404, `${path} should be 404`);
}
// Vercel's firewall answers 403 for WordPress image paths before the site does.
const oldImage = (await follow('/wp-content/uploads/2020/01/photo.jpg')).statuses.at(-1);
check([403, 404].includes(oldImage), `old WordPress images returned ${oldImage}`);

// 3. Crawl every page reachable from the sitemap and its internal links.
const sitemap = (await follow('/sitemap.xml')).html;
const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
check(listed.length > 40, `sitemap lists only ${listed.length} pages`);
const seen = new Map();
// Nothing links to a draft, so review builds need them added here.
const drafts = [];
for (const slug of ['acne-and-acne-scars', 'botox-dysport', 'hair-loss-prp', 'skin-cancer-screening']) {
  const page = await follow(`/treatments/${slug}`);
  if (page.html.includes('Draft for physician review')) drafts.push(`/treatments/${slug}`);
}
const queue = new Set(['/', '/skin-shop/in-office', ...drafts, ...listed]);
const linkedAnchors = [];
while (queue.size) {
  const batch = [...queue];
  queue.clear();
  await pool(batch, async (path) => {
    const page = await follow(path);
    seen.set(path, page);
    check(page.statuses.join() === '200', `${path} returned ${page.statuses.join(' > ')}`);
    for (const [, href] of page.html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
      if (!href.startsWith('/') && !href.startsWith('#')) continue;
      const target = new URL(href.replaceAll('&amp;', '&'), `${base}${path}`);
      check(path === target.pathname || !drafts.includes(target.pathname), `${path} links to the draft ${target.pathname}`);
      if (target.hash) linkedAnchors.push([path, target.pathname, target.hash.slice(1)]);
      if (!seen.has(target.pathname) && !target.pathname.endsWith('.pdf')) queue.add(target.pathname);
    }
  });
}
for (const [from, path, id] of linkedAnchors) {
  check(seen.get(path)?.html.includes(`id="${id}"`), `${from} links to missing anchor ${path}#${id}`);
}

const text = (value) => value.replace(/<[^>]+>/g, '').trim();
const titles = new Map();
const descriptions = new Map();
for (const [path, { html }] of seen) {
  const title = html.match(/<title>(.*?)<\/title>/)?.[1] ?? '';
  const description = html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? '';
  const canonical = html.match(/<link rel="canonical" href="(.*?)"/)?.[1] ?? '';
  const h1s = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)].map((match) => text(match[1]));
  const isDraft = html.includes('Draft for physician review');
  check(title && !titles.has(title), `${path} title repeats ${titles.get(title)}: ${title}`);
  check(description && !descriptions.has(description), `${path} description repeats ${descriptions.get(description)}`);
  titles.set(title, path);
  descriptions.set(description, path);
  check(canonical === `${origin}${path === '/' ? '' : path}`, `${path} canonical is ${canonical}`);
  check(h1s.length === 1 && h1s[0], `${path} has ${h1s.length} h1 elements`);
  check(html.includes('property="og:image"'), `${path} has no social image`);
  check(html.match(/property="og:url" content="(.*?)"/)?.[1] === canonical, `${path} og:url differs from canonical`);
  check(!/[\u2013\u2014]/.test(text(html.replace(/<script\b.*?<\/script>/gs, ''))), `${path} contains a long dash`);
  const isNoindex = /<meta name="robots" content="noindex/.test(html);
  check(isNoindex === (isDraft || path === '/skin-shop/in-office'), `${path} has the wrong robots tag`);
  check(!(isNoindex && listed.includes(path)), `${path} is noindex but in the sitemap`);
  check(isNoindex || listed.includes(path), `${path} is indexable but missing from the sitemap`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      const data = JSON.stringify(JSON.parse(json));
      check(!/aggregateRating|acceptedInsurance|"review"/.test(data), `${path} has unsupported schema`);
    } catch {
      problems.push(`${path} has invalid JSON-LD`);
    }
  }
  check(!/!/.test(text(html.replace(/<(script|style)\b.*?<\/\1>/gs, '').replace(/<!--.*?-->|<!DOCTYPE[^>]*>/gs, ''))), `${path} contains an exclamation point`);
  // The text line must never sit behind a tel: link or in schema.
  check(!/tel:\+?1?2488262536|"telephone":"\+12488262536/.test(html), `${path} uses the text number for calls`);
}

// 4. Search controls depend on the host name.
const robots = (await follow('/robots.txt')).html;
check(!robots.includes('llms.txt') && robots.includes(`${origin}/sitemap.xml`), 'robots.txt is wrong');
if (base.startsWith('http://localhost')) {
  const tag = (host) => new Promise((resolve, reject) => {
    http.get(`${base}/`, { headers: { host } }, (response) => {
      response.resume();
      resolve(response.headers['x-robots-tag']);
    }).on('error', reject);
  });
  check((await tag('novicegroupderm.com')) === undefined, 'the real domain is noindex');
  check((await tag('www.novicegroupderm.com')) === undefined, 'the www domain is noindex');
  // The real domain must not open a draft or accept a test request, even if it
  // is pointed at a preview build.
  const statusOn = (host, path, body) => new Promise((resolve, reject) => {
    const request = http.request(base + path, { method: body ? 'POST' : 'GET', headers: { host } }, (response) => {
      response.resume();
      resolve(response.statusCode);
    });
    request.on('error', reject);
    request.end(body);
  });
  const paths = ['%73kin-cancer-screening', 'skin%2dcancer-screening', '%73kin-cancer-screening?_rsc=1'];
  for (const host of ['novicegroupderm.com', 'novicegroupderm.com.']) {
    for (const path of paths) check((await statusOn(host, `/treatments/${path}`)) === 404, `${host} opens the draft ${path}`);
  }
  const pageOn = (path, headers) => new Promise((resolve, reject) => {
    http.get(base + path, { headers }, (response) => {
      let html = '';
      response.setEncoding('utf8').on('data', (chunk) => (html += chunk)).on('end', () => resolve(html));
    }).on('error', reject);
  });
  if (process.env.APPOINTMENT_DELIVERY !== 'live') {
    for (const headers of [{ host: 'novicegroupderm.com' }, { host: 'www.novicegroupderm.com' }, { host: 'localhost', 'x-forwarded-host': 'novicegroupderm.com' }]) {
      const label = JSON.stringify(headers);
      check(!(await pageOn('/contact', headers)).includes('<form'), `/contact shows a form to ${label}`);
      check((await pageOn('/privacy', headers)).includes('does not collect appointment requests'), `/privacy describes online requests to ${label}`);
      check(!(await pageOn('/terms', headers)).includes('requests sent online'), `/terms describes online requests to ${label}`);
    }
  }
  if ((await statusOn('localhost', '/api/contact', '{}')) !== 503) {
    const live = process.env.APPOINTMENT_DELIVERY === 'live';
    check(live || (await statusOn('novicegroupderm.com', '/api/contact', '{}')) === 503, 'the real domain accepts test requests');
  }
  for (const host of ['novice-group-derm-website.vercel.app', 'novicegroupderm.com.example.com', 'xnovicegroupderm.com']) {
    check((await tag(host))?.includes('noindex'), `${host} is indexable`);
  }
} else {
  const response = await fetch(base, { headers });
  check(response.headers.get('x-robots-tag')?.includes('noindex'), 'this host is indexable');
}

// 5. Icons. Each size is declared once, resolves, and is the size it claims.
const home = await (await fetch(base, { headers })).text();
const iconTags = [...home.matchAll(/<link[^>]+rel="(icon|apple-touch-icon|manifest)"[^>]*>/g)].map(([tag, rel]) => ({
  rel,
  href: tag.match(/href="([^"]+)"/)[1],
  sizes: tag.match(/sizes="([^"]+)"/)?.[1],
}));
const pngSize = async (path) => {
  const response = await fetch(base + path, { headers });
  const bytes = Buffer.from(await response.arrayBuffer());
  const isPng = response.ok && bytes.toString('latin1', 1, 4) === 'PNG';
  return isPng ? `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}` : `not a PNG (${response.status})`;
};
for (const [rel, sizes] of [['icon', '16x16'], ['icon', '32x32'], ['icon', '48x48'], ['apple-touch-icon', '180x180']]) {
  const matches = iconTags.filter((tag) => tag.rel === rel && tag.sizes === sizes && !tag.href.includes('.ico'));
  check(matches.length === 1, `${rel} ${sizes} is declared ${matches.length} times`);
  for (const { href } of matches) check((await pngSize(href)) === sizes, `${href} is not ${sizes}`);
}
for (const file of ['favicon.ico', 'icon.svg', 'manifest.webmanifest']) {
  const matches = iconTags.filter(({ href }) => href.includes(file));
  check(matches.length === 1, `${file} is declared ${matches.length} times`);
  for (const { href } of matches) check((await fetch(base + href, { headers })).ok, `${href} is missing`);
}
const manifest = await (await fetch(`${base}/manifest.webmanifest`, { headers })).json();
for (const icon of manifest.icons) check((await pngSize(icon.src)) === icon.sizes, `${icon.src} is not ${icon.sizes}`);
check(home.includes(`"logo":"${origin}/icon-512.png"`), 'structured data has no logo');

console.log(`${rows.length} legacy addresses, ${seen.size} pages, ${linkedAnchors.length} anchored links checked.`);
assert.deepEqual(problems, []);
console.log('Site checks passed.');
