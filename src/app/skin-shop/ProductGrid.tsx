'use client';

import type { Product } from './catalog';
import { ProductCard } from './ProductCard';
import { useSavedProducts } from './useSavedProducts';

interface Props {
  items: Product[];
}

export function ProductGrid({ items }: Props) {
  const { saved, toggle, announcement } = useSavedProducts();

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            isSaved={saved.includes(product.id)}
            onToggleSave={toggle}
            priority={index < 2}
          />
        ))}
      </div>
      <p className="sr-only" role="status">
        {announcement}
      </p>
    </>
  );
}
