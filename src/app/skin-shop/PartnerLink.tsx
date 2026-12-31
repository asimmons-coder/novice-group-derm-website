'use client';

import { ArrowUpRight } from 'lucide-react';
import { track } from '@/lib/analytics';
import { clsx } from '@/lib/clsx';
import { partnerFor, storeLinks, type Product } from './catalog';

interface Props {
  product: Product;
  className?: string;
}

// The analytics event names the store only, never the product.
export function PartnerLink({ product, className }: Props) {
  const store = product.brand === 'Revision Skincare' ? 'Revision' : 'SkinMedica';

  return (
    <a
      href={product.url ?? storeLinks[product.brand]}
      target="_blank"
      rel="noopener"
      onClick={() => track('partner_store_click', { partner: partnerFor(product), placement: 'shop' })}
      className={clsx(
        'w-full inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-charcoal text-warm-white px-5 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-deep-brown transition-colors',
        className,
      )}
    >
      {product.url ? `Buy from ${store}` : `Open the ${store} store`}
      <span className="sr-only">: {product.name}, opens in a new tab</span>
      <ArrowUpRight size={15} aria-hidden />
    </a>
  );
}
