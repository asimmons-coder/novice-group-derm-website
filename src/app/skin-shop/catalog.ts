export interface BaseProduct {
  name: string;
  category: string;
  brand: 'Revision Skincare' | 'SkinMedica';
  image: string;
  summary: string;
  facts: string[];
}

export type Product = BaseProduct & {
  id: string;
  concerns: string[];
  /** Concise single-line description used for cards & search */
  description: string;
  /** Direct partner product URL, checked 2026-12-30. Null opens the brand storefront. */
  url: string | null;
};

export const storeLinks: Record<BaseProduct['brand'], string> = {
  'Revision Skincare': 'https://revisionskincare.com/?scpid=22330',
  SkinMedica: 'https://novicegroupdermatology.brilliantconnections.com/',
};

// Direct Revision product slugs verified against revisionskincare.com.
// Practice partner parameter scpid=22330 should be confirmed with Revision before launch.
const revisionLinks: Record<string, string> = {
  'Intellishade Original': 'intellishade-original-spf-45',
  'Intellishade Matte': 'intellishade-matte-spf-45',
  'Intellishade TruPhysical': 'intellishade-truphysical-spf-45',
  'Intellishade Clear SPF 50': 'intellishade-clear-spf-50',
  'HA HydraSerum+': 'ha-hydraserum',
  'Firming Night Treatment': 'firming-night-treatment-1-oz',
  'DEJ Eye Cream': 'd-e-j-eye-cream',
  Nectifirm: 'nectifirm',
  'Nectifirm Advanced': 'nectifirm-advanced',
};

// SkinMedica pages on the practice's own Brilliant Connections storefront. The
// subdomain is what credits the practice, so never swap in a skinmedica.com link.
// Scar Recovery Gel, Replenish Hydrating Cream, and HA5 returned 410 Gone at their
// old addresses and have no confirmed replacement, so they open the storefront.
const skinMedicaStore = 'https://novicegroupdermatology.brilliantconnections.com';
const skinMedicaLinks: Record<string, string> = {
  'Facial Cleanser': 'skinmedica%C2%AE-products/cleanse/20087549.html',
  'AHA/BHA Exfoliating Cleanser': 'skinmedica%C2%AE-products/cleanse/20086695.html',
  'Total Defense + Repair SPF 34': 'skinmedica%C2%AE-products/protect/20086612.html',
  'TNS Advanced+ Serum': 'skin-concern/anti-aging/20086513.html',
  'Dermal Repair Cream': 'dry/20086508.html',
  'Ceramide Treatment Cream': 'skinmedica%C2%AE-products/moisturize-and-hydrate/20087539.html',
  'Instant Bright Eye Cream': 'skinmedica%C2%AE-products/brighten/20086701.html',
  'TNS Eye Repair': 'area-of-concern/eyes/20087541.html',
  'Retinol 0.25': 'skinmedica%C2%AE-products/correct/20086707.html',
  'Retinol 0.5': 'skinmedica%C2%AE-products/correct/20086709.html',
  'Retinol 1.0': 'skinmedica%C2%AE-products/correct/20086711.html',
};

export const skinMedicaAccountLinks = {
  orders: `${skinMedicaStore}/checkorder?lang=en_US`,
  account: `${skinMedicaStore}/account?lang=en_US`,
  // Not in our catalog, but still sold by the partner store.
  lumivive: `${skinMedicaStore}/skinmedica%C2%AE-products/correct/20087796.html?lang=en_US`,
};

const baseProducts: BaseProduct[] = [
  // Cleansers
  {
    name: 'Facial Cleanser',
    category: 'Cleanser',
    brand: 'SkinMedica',
    image: '/images/shop/facial-cleanser.jpg',
    summary: 'Gentle daily facial cleanser for all skin types',
    facts: [
      'Gentle daily cleanser for all skin types',
      'Removes makeup and impurities without stripping',
      'The first step of any regimen, AM and PM',
    ],
  },
  {
    name: 'AHA/BHA Exfoliating Cleanser',
    category: 'Cleanser',
    brand: 'SkinMedica',
    image: '/images/shop/aha-bha-cleanser.jpg',
    summary: 'Exfoliating cleanser with AHA and BHA acids',
    facts: [
      'Exfoliating cleanser with AHA and BHA acids',
      'Smooths texture and evens tone',
      'Best for normal to oily skin',
    ],
  },
  // Sunscreens
  {
    name: 'Intellishade Original',
    category: 'Sunscreen',
    brand: 'Revision Skincare',
    image: '/images/shop/intellishade-original.jpg',
    summary: 'Tinted daily moisturizer with SPF 45',
    facts: [
      '5-in-1 tinted moisturizer with SPF 45',
      'Peptides support a firmer, younger look',
      'Sheer tint adapts to most skin tones',
    ],
  },
  {
    name: 'Intellishade Matte',
    category: 'Sunscreen',
    brand: 'Revision Skincare',
    image: '/images/shop/intellishade-matte.jpg',
    summary: 'Tinted sunscreen with a matte finish · SPF 45',
    facts: [
      'Tinted moisturizer with SPF 45',
      'Matte finish controls shine all day',
      'Ideal for combination and oily skin',
    ],
  },
  {
    name: 'Intellishade TruPhysical',
    category: 'Sunscreen',
    brand: 'Revision Skincare',
    image: '/images/shop/intellishade-truphysical.jpg',
    summary: '100% mineral tinted sunscreen · SPF 45',
    facts: [
      '100% mineral tinted SPF 45',
      'Zinc and titanium filters, no chemical actives',
      'A favorite for sensitive skin',
    ],
  },
  {
    name: 'Intellishade Clear SPF 50',
    category: 'Sunscreen',
    brand: 'Revision Skincare',
    image: '/images/shop/intellishade-clear.jpg',
    summary: 'Weightless invisible daily sunscreen · SPF 50',
    facts: [
      'Weightless invisible SPF 50',
      'No tint, no white cast',
      'Wears beautifully under makeup',
    ],
  },
  {
    name: 'Total Defense + Repair SPF 34',
    category: 'Sunscreen',
    brand: 'SkinMedica',
    image: '/images/shop/total-defense-spf34.jpg',
    summary: 'Broad-spectrum SPF 34 with antioxidants',
    facts: [
      'Broad-spectrum SPF 34 with antioxidants',
      'Defends against UVA, UVB, and infrared',
      'Supports skin repair while it protects',
    ],
  },
  // Serums
  {
    name: 'HA HydraSerum+',
    category: 'Serum',
    brand: 'Revision Skincare',
    image: '/images/shop/hydrating-serum.jpg',
    summary: 'Lightweight hyaluronic hydrating serum',
    facts: [
      'Lightweight hyaluronic hydration boost',
      'Layers cleanly under any moisturizer',
      'All skin types, AM and PM',
    ],
  },
  {
    name: 'HA5 Rejuvenating Hydrator',
    category: 'Serum',
    brand: 'SkinMedica',
    image: '/images/shop/ha5.jpg',
    summary: 'Five forms of hyaluronic acid for lasting hydration',
    facts: [
      'Five forms of hyaluronic acid',
      'Instantly smooths the look of fine lines',
      'Supports the skin’s own hydration',
    ],
  },
  {
    name: 'TNS Advanced+ Serum',
    category: 'Serum',
    brand: 'SkinMedica',
    image: '/images/shop/tns-advanced.jpg',
    summary: 'Flagship growth factor serum for fine lines and firmness',
    facts: [
      'SkinMedica’s flagship growth factor serum',
      'Targets coarse wrinkles and sagging skin',
      'Visible improvement in as little as 2 weeks',
    ],
  },
  // Moisturizers
  {
    name: 'Replenish Hydrating Cream',
    category: 'Moisturizer',
    brand: 'SkinMedica',
    image: '/images/shop/replenish.jpg',
    summary: 'Lightweight daily moisturizer for normal to dry skin',
    facts: [
      'Lightweight daily moisturizer',
      'Replenishes moisture without heaviness',
      'Normal to dry skin',
    ],
  },
  {
    name: 'Dermal Repair Cream',
    category: 'Moisturizer',
    brand: 'SkinMedica',
    image: '/images/shop/dermal-repair.jpg',
    summary: 'Ultra-rich restorative moisturizer with vitamins C & E',
    facts: [
      'Ultra-rich restorative moisturizer',
      'Vitamins C and E nourish dry skin',
      'A longtime favorite for mature skin',
    ],
  },
  {
    name: 'Ceramide Treatment Cream',
    category: 'Moisturizer',
    brand: 'SkinMedica',
    image: '/images/shop/ceramide.jpg',
    summary: 'Ceramide barrier-repair cream for dry or sensitized skin',
    facts: [
      'Ceramide barrier-repair cream',
      'Calms dry or sensitized skin',
      'Well suited to post-procedure care',
    ],
  },
  {
    name: 'Firming Night Treatment',
    category: 'Moisturizer',
    brand: 'Revision Skincare',
    image: '/images/shop/firming-night-cream.jpg',
    summary: 'Overnight firming moisturizer with peptides and antioxidants',
    facts: [
      'Overnight firming treatment',
      'Peptides and antioxidants work while you sleep',
      'Wake to smoother-feeling skin',
    ],
  },
  // Eyes
  {
    name: 'DEJ Eye Cream',
    category: 'Eyes',
    brand: 'Revision Skincare',
    image: '/images/shop/dej-eye-cream.jpg',
    summary: 'Total eye-area rejuvenation for crow’s feet and lids',
    facts: [
      'Total eye-area rejuvenation',
      'Improves the look of crow’s feet and upper lids',
      'Backed by Revision’s clinical studies',
    ],
  },
  {
    name: 'Instant Bright Eye Cream',
    category: 'Eyes',
    brand: 'SkinMedica',
    image: '/images/shop/instant-bright-eye.jpg',
    summary: 'Brightening eye cream for dark circles and firmness',
    facts: [
      'Brightens tired-looking eyes on contact',
      'Optical diffusers soften dark circles',
      'Firms and hydrates over time',
    ],
  },
  {
    name: 'TNS Eye Repair',
    category: 'Eyes',
    brand: 'SkinMedica',
    image: '/images/shop/tns-eye-repair.jpg',
    summary: 'Rich growth factor eye cream for fine lines and dark circles',
    facts: [
      'Growth factor eye cream',
      'Targets crow’s feet and dark circles',
      'Rich texture, ideal at night',
    ],
  },
  // Neck
  {
    name: 'Nectifirm',
    category: 'Neck',
    brand: 'Revision Skincare',
    image: '/images/shop/nectifirm.jpg',
    summary: 'Original neck-firming cream for early signs of aging',
    facts: [
      'The original neck-firming cream',
      'Smooths crepey skin on neck and décolleté',
      'Start here for early signs of aging',
    ],
  },
  {
    name: 'Nectifirm Advanced',
    category: 'Neck',
    brand: 'Revision Skincare',
    image: '/images/shop/nectifirm-advanced.jpg',
    summary: 'Next-generation neck firming with eight peptides',
    facts: [
      'Next-generation neck firming',
      'Eight peptides plus plant extracts',
      'For moderate to advanced neck aging',
    ],
  },
  // Treatments
  {
    name: 'Scar Recovery Gel with Centelline',
    category: 'Treatment',
    brand: 'SkinMedica',
    image: '/images/shop/scar-recovery.jpg',
    summary: 'Targeted gel with Centelline to minimize scar appearance',
    facts: [
      'Minimizes the appearance of scars',
      'Centelline calms and supports healing skin',
      'Begin once the skin has closed',
    ],
  },
  {
    name: 'Retinol 0.25',
    category: 'Treatment',
    brand: 'SkinMedica',
    image: '/images/shop/retinol-025.jpg',
    summary: 'Entry-strength nightly retinol for texture and fine lines',
    facts: [
      'Entry-strength nightly retinol',
      'Refines texture and softens fine lines',
      'The right starting point for retinol beginners',
    ],
  },
  {
    name: 'Retinol 0.5',
    category: 'Treatment',
    brand: 'SkinMedica',
    image: '/images/shop/retinol-05.jpg',
    summary: 'Mid-strength nightly retinol for tone and fine lines',
    facts: [
      'Mid-strength nightly retinol',
      'Refines texture and softens fine lines',
      'Step up once 0.25 is well tolerated',
    ],
  },
  {
    name: 'Retinol 1.0',
    category: 'Treatment',
    brand: 'SkinMedica',
    image: '/images/shop/retinol-10.jpg',
    summary: 'Maximum-strength nightly retinol for experienced users',
    facts: [
      'Maximum-strength nightly retinol',
      'For experienced retinol users',
      'Use PM only, always pair with SPF',
    ],
  },
];

function concernsFor(p: BaseProduct): string[] {
  if (p.category === 'Sunscreen') {
    return ['Sun protection', ...(p.name.includes('TruPhysical') ? ['Sensitive skin'] : [])];
  }
  if (p.category === 'Moisturizer' || /Hydrat|HA5|HA HydraSerum/.test(p.name)) {
    return ['Dryness', ...(p.name.includes('Ceramide') ? ['Sensitive skin'] : [])];
  }
  if (/Retinol|AHA/.test(p.name)) {
    return ['Uneven tone', 'Fine lines'];
  }
  if (p.category === 'Eyes' || p.category === 'Neck' || p.name.includes('TNS')) {
    return ['Fine lines'];
  }
  return [];
}

const featuredOrder = ['Intellishade Original', 'HA HydraSerum+', 'TNS Advanced+ Serum'];

export const products: Product[] = baseProducts
  .map((p) => ({
    ...p,
    id: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''),
    concerns: concernsFor(p),
    description: p.summary,
    url: revisionLinks[p.name]
      ? `https://revisionskincare.com/products/${revisionLinks[p.name]}?scpid=22330`
      : skinMedicaLinks[p.name]
        ? `${skinMedicaStore}/${skinMedicaLinks[p.name]}?lang=en_US`
        : null,
  }))
  .sort((a, b) => {
    const ai = featuredOrder.indexOf(a.name);
    const bi = featuredOrder.indexOf(b.name);
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });

export const categories = [
  'Cleanser',
  'Sunscreen',
  'Serum',
  'Moisturizer',
  'Eyes',
  'Neck',
  'Treatment',
];

export interface CategoryPage {
  slug: string;
  category: string;
  title: string;
  description: string;
}

// Slugs match the old /product-category/ addresses.
export const categoryPages: CategoryPage[] = [
  { slug: 'cleansers', category: 'Cleanser', title: 'Cleansers', description: 'SkinMedica cleansers for daily use and exfoliation.' },
  { slug: 'sunscreens', category: 'Sunscreen', title: 'Sunscreens', description: 'Tinted and clear daily sunscreens from Revision Skincare and SkinMedica.' },
  { slug: 'serums', category: 'Serum', title: 'Serums', description: 'Hydrating and treatment serums from Revision Skincare and SkinMedica.' },
  { slug: 'moisturizers', category: 'Moisturizer', title: 'Moisturizers', description: 'Daily and overnight moisturizers from Revision Skincare and SkinMedica.' },
  { slug: 'eyes', category: 'Eyes', title: 'Eye Care', description: 'Eye creams from Revision Skincare and SkinMedica.' },
  { slug: 'neck', category: 'Neck', title: 'Neck Care', description: 'Nectifirm neck creams from Revision Skincare.' },
  { slug: 'treatments', category: 'Treatment', title: 'Retinol and Scar Treatments', description: 'SkinMedica retinol in three strengths, and scar gel.' },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function categoryPageFor(product: Product) {
  return categoryPages.find((page) => page.category === product.category);
}

export function partnerFor(product: Product): 'revision' | 'skinmedica' {
  return product.brand === 'Revision Skincare' ? 'revision' : 'skinmedica';
}

export const concerns = [
  'Dryness',
  'Fine lines',
  'Uneven tone',
  'Sensitive skin',
  'Sun protection',
];

export const brands: BaseProduct['brand'][] = ['Revision Skincare', 'SkinMedica'];

export type Filters = {
  query: string;
  category: string;
  brand: string;
  concern: string;
  savedOnly: boolean;
  saved: string[];
  sort: string;
};

export function filterProducts(filters: Filters): Product[] {
  const words = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const result = products.filter((p) => {
    const haystack = [p.name, p.brand, p.category, p.description, ...p.concerns, ...p.facts]
      .join(' ')
      .toLowerCase();
    return (
      words.every((word) => haystack.includes(word)) &&
      (!filters.category || p.category === filters.category) &&
      (!filters.brand || p.brand === filters.brand) &&
      (!filters.concern || p.concerns.includes(filters.concern)) &&
      (!filters.savedOnly || filters.saved.includes(p.id))
    );
  });

  if (filters.sort === 'az') {
    return [...result].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (filters.sort === 'brand') {
    return [...result].sort(
      (a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name),
    );
  }
  return result;
}
