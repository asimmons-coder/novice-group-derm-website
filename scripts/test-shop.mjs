import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { categories, categoryPages, filterProducts, products } from '../src/app/skin-shop/catalog.ts';

const base = {
  query: '',
  category: '',
  brand: '',
  concern: '',
  savedOnly: false,
  saved: [],
  sort: 'featured',
};

assert.equal(filterProducts(base).length, 23);
assert.deepEqual(
  filterProducts({ ...base, query: '  ReViSiOn  INTELLISHADE ' })
    .map((p) => p.name)
    .sort(),
  [
    'Intellishade Clear SPF 50',
    'Intellishade Matte',
    'Intellishade Original',
    'Intellishade TruPhysical',
  ],
);

const sunscreen = filterProducts({
  ...base,
  concern: 'Sun protection',
  brand: 'Revision Skincare',
});
assert.equal(sunscreen.length, 4);
assert(sunscreen.every((p) => p.category === 'Sunscreen' && p.brand === 'Revision Skincare'));

assert.equal(filterProducts({ ...base, query: 'no-such-product' }).length, 0);
assert.equal(
  filterProducts({ ...base, savedOnly: true, saved: [products[0].id] })[0].id,
  products[0].id,
);
assert.equal(filterProducts({ ...base, savedOnly: true }).length, 0);
assert.equal(new Set(products.map((p) => p.id)).size, products.length);
assert.deepEqual(
  filterProducts({ ...base, sort: 'az' }).map((p) => p.name),
  products.map((p) => p.name).sort((a, b) => a.localeCompare(b)),
);
assert(products.every((p) => existsSync(new URL('../public' + p.image, import.meta.url))));
for (const product of products.filter((p) => p.url)) {
  const url = new URL(product.url);
  if (product.brand === 'Revision Skincare') {
    assert.equal(url.hostname, 'revisionskincare.com');
    assert.equal(url.searchParams.get('scpid'), '22330');
  } else {
    assert.equal(url.hostname, 'novicegroupdermatology.brilliantconnections.com');
  }
}
// A new gap here means a partner link was dropped.
assert.deepEqual(
  products.filter((p) => !p.url).map((p) => p.id).sort(),
  ['ha5-rejuvenating-hydrator', 'replenish-hydrating-cream', 'scar-recovery-gel-with-centelline'],
);
assert.deepEqual(categoryPages.map((page) => page.category).sort(), [...categories].sort());

console.log('Shop: catalog, images, search, filters, saved list, sorting, and partner links passed.');
