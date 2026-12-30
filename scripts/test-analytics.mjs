import assert from 'node:assert/strict';
import { pageGroup, sanitizeEvent } from '../src/lib/analytics.ts';

assert.equal(sanitizeEvent('form_contents', {}), null);
assert.deepEqual(
  sanitizeEvent('partner_store_click', {
    partner: 'revision',
    placement: 'someone@example.com',
    product: 'Retinol 1.0',
    email: 'someone@example.com',
  }),
  { name: 'partner_store_click', props: { partner: 'revision' } },
);
// A page view never says which condition, product, or doctor someone looked at.
assert.equal(pageGroup('/treatments/hair-loss-prp'), 'services');
assert.equal(pageGroup('/skin-shop/retinol-1-0'), 'shop');
assert.equal(pageGroup('/skin-shop/in-office'), 'shop_in_office');
assert.equal(pageGroup('/providers/taylor-novice'), 'providers');
assert.equal(pageGroup('/anything/else'), 'other');

console.log('Analytics: event allow-list and page grouping passed.');
