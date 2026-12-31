// Every public URL on the WordPress site (crawled 2026-12-30) and where it goes.
// Printed QR codes point at these addresses, so do not remove an entry.
//
// Fragments (#cosmetic, #bio_taylornovice, #policies) never reach the server.
// Browsers carry them through the redirect, so each destination page contains an
// element with the same id. scripts/test-site.mjs checks both halves.

export interface LegacyRedirect {
  source: string;
  destination: string;
  permanent: boolean;
}

export const legacyProductMap: Record<string, string> = {
  'revision-dej-eye-cream': 'dej-eye-cream',
  'revision-firming-night-cream': 'firming-night-treatment',
  'revision-hydrating-serum': 'ha-hydraserum',
  'revision-nectifirm': 'nectifirm',
  'revision-nectifirm-advanced': 'nectifirm-advanced',
  'revision-skincare-intellishade-matte': 'intellishade-matte',
  'revision-skincare-intellishade-original': 'intellishade-original',
  'revision-skincare-intellishade-truphysical': 'intellishade-truphysical',
  'revision-skincare-multi-protection-spf-50': 'intellishade-clear-spf-50',
  // The next two WordPress slugs did not match the product on the page.
  'revision-teamine-eye-complex-copy': 'total-defense-repair-spf-34',
  'tns-advanced-serum': 'scar-recovery-gel-with-centelline',
  'skinmedica-tns-advanced-serum': 'tns-advanced-serum',
  'skin-medica-retinol-25': 'retinol-0-25',
  'skinmedica-retinol-5': 'retinol-0-5',
  'skinmedica-retinol-1-0': 'retinol-1-0',
  'skinmedica-aha-bha-exfoliating-cleanser': 'aha-bha-exfoliating-cleanser',
  'skinmedica-facial-cleanser': 'facial-cleanser',
  'skinmedica-ceramide-treatment-cream': 'ceramide-treatment-cream',
  'skinmedica-dermal-repair-cream': 'dermal-repair-cream',
  'skinmedica-replenish-hydrating-cream': 'replenish-hydrating-cream',
  'skinmedica-ha5-rejuvenating-hydrator': 'ha5-rejuvenating-hydrator',
  'skinmedica-instant-bright-eye-cream': 'instant-bright-eye-cream',
  'skinmedica-tns-eye-repair': 'tns-eye-repair',
};

// Sold on the WordPress shop but not in the new catalog.
export const legacyUnlistedProducts = [
  'skinmedica-lytera-2-0',
  'skinmedica-lumivive-system-damage-defense-serum-and-revitalize-repair-complex',
];

export const legacyCategoryMap: Record<string, string> = {
  cleansers: 'cleansers',
  sunscreens: 'sunscreens',
  serums: 'serums',
  moisturizers: 'moisturizers',
  eyes: 'eyes',
  neck: 'neck',
  miscellaneous: 'treatments',
};

const permanent = (source: string, destination: string): LegacyRedirect => ({
  source,
  destination,
  permanent: true,
});

export const legacyRedirects: LegacyRedirect[] = [
  // Pages
  permanent('/about', '/our-story'),
  permanent('/visit', '/contact'),
  permanent('/book', '/contact'),
  permanent('/schedule', '/contact'),
  permanent('/author/:path*', '/blog'),

  // Shop
  ...Object.entries(legacyProductMap).map(([from, to]) =>
    permanent(`/product/${from}`, `/skin-shop/${to}`),
  ),
  ...legacyUnlistedProducts.map((slug) =>
    permanent(`/product/${slug}`, '/skin-shop/orders#not-listed'),
  ),
  permanent('/product/:path*', '/skin-shop'),
  ...Object.entries(legacyCategoryMap).map(([from, to]) =>
    permanent(`/product-category/${from}`, `/skin-shop/category/${to}`),
  ),
  permanent('/product-category/:path*', '/skin-shop'),
  permanent('/shop/:path*', '/skin-shop'),
  permanent('/shop-page-custom', '/skin-shop'),
  permanent('/my-cart', '/skin-shop'),
  permanent('/cart', '/skin-shop'),
  permanent('/checkout/:path*', '/skin-shop/orders'),
  permanent('/my-account/:path*', '/skin-shop/orders'),

  permanent('/wp-sitemap.xml', '/sitemap.xml'),

  // Files. Old images have no equivalent and correctly return 404.
  permanent(
    '/wp-content/uploads/2025/12/PatientForms_NoviceGroup_2026.pdf',
    '/forms/PatientForms_NoviceGroup_2026.pdf',
  ),
  {
    source: '/wp-content/uploads/:path(.*\\.pdf)',
    destination: '/patient-resources#forms',
    permanent: false,
  },

  // Shortcuts used by earlier versions of this site
  permanent('/services/medical', '/services/medical-dermatology'),
  permanent('/services/cosmetic', '/services/cosmetic-aesthetics'),
  permanent('/services/surgical', '/services/surgical-dermatology'),
  permanent('/services/pathology', '/services/dermatopathology'),
  permanent('/blog/in-house-dermatopathology-bloomfield-hills', '/blog/who-reads-your-biopsy'),
];
