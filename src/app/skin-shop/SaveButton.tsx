'use client';

import { Bookmark } from 'lucide-react';
import { useSavedProducts } from './useSavedProducts';

interface Props {
  productId: string;
}

export function SaveButton({ productId }: Props) {
  const { saved, toggle, announcement } = useSavedProducts();
  const isSaved = saved.includes(productId);

  return (
    <>
      <button
        type="button"
        aria-pressed={isSaved}
        onClick={() => toggle(productId)}
        className="w-full inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-charcoal/40 px-5 py-2.5 text-sm font-medium text-charcoal hover:border-charcoal transition-colors"
      >
        <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} aria-hidden />
        {isSaved ? 'Saved to your list' : 'Save to my list'}
      </button>
      <p className="sr-only" role="status">
        {announcement}
      </p>
    </>
  );
}
