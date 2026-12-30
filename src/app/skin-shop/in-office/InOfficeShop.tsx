'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Bookmark, Search } from 'lucide-react';
import { track } from '@/lib/analytics';
import { filterProducts } from '../catalog';
import { PartnerLink } from '../PartnerLink';
import { useSavedProducts } from '../useSavedProducts';

export function InOfficeShop() {
  const [query, setQuery] = useState('');
  const { saved, toggle, announcement } = useSavedProducts();
  const results = filterProducts({
    query,
    category: '',
    brand: '',
    concern: '',
    savedOnly: false,
    saved,
    sort: 'az',
  });

  useEffect(() => track('in_office_shop_view', { placement: 'shop' }), []);

  return (
    <>
      <label htmlFor="in-office-search" className="block text-sm font-semibold text-charcoal mb-2">
        Product name
      </label>
      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-gray" aria-hidden />
        <input
          id="in-office-search"
          type="search"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="form-input !pl-11"
        />
      </div>
      <p className="mb-3 text-sm text-warm-gray" aria-live="polite">
        {results.length} {results.length === 1 ? 'product' : 'products'}
      </p>
      <ul className="space-y-3">
        {results.map((product) => {
          const isSaved = saved.includes(product.id);
          return (
            <li key={product.id} className="bg-warm-white border border-sand rounded-2xl p-4">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 rounded-xl bg-white border border-sand/60">
                  <Image src={product.image} alt="" fill sizes="80px" className="object-contain p-2" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-warm-gray">{product.brand}</p>
                  <h2 className="font-display text-lg leading-snug text-charcoal">
                    <Link href={`/skin-shop/${product.id}`} className="underline-offset-4 hover:underline">
                      {product.name}
                    </Link>
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label={`Save ${product.name}`}
                  aria-pressed={isSaved}
                  onClick={() => toggle(product.id)}
                  className="h-11 w-11 shrink-0 rounded-full border border-sand flex items-center justify-center text-charcoal"
                >
                  <Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} aria-hidden />
                </button>
              </div>
              <PartnerLink product={product} className="mt-4" />
            </li>
          );
        })}
      </ul>
      {results.length === 0 && (
        <p className="text-charcoal">Nothing matches that name. Ask at the front desk and we will help.</p>
      )}
      <p className="sr-only" role="status">
        {announcement}
      </p>
    </>
  );
}
