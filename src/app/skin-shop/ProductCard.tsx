'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Bookmark } from 'lucide-react';
import { clsx } from '@/lib/clsx';
import type { Product } from './catalog';
import { PartnerLink } from './PartnerLink';

interface Props {
  product: Product;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  priority?: boolean;
}

export function ProductCard({ product, isSaved, onToggleSave, priority = false }: Props) {
  const href = `/skin-shop/${product.id}`;

  return (
    <article className="group bg-warm-white border border-sand rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-xl transition-all duration-500">
      <div className="relative aspect-[4/3] bg-white border-b border-sand/60 overflow-hidden">
        {/* The product name below is the link people tab to; this one repeats it. */}
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 32vw"
            priority={priority}
            className="object-contain p-6 transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        <span className="pointer-events-none absolute top-4 left-4 bg-cream/95 border border-sand/80 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.15em] font-semibold text-sage-deep">
          {product.category}
        </span>
        <button
          type="button"
          onClick={() => onToggleSave(product.id)}
          aria-label={`Save ${product.name}`}
          aria-pressed={isSaved}
          className={clsx(
            'absolute top-3 right-3 h-11 w-11 rounded-full border flex items-center justify-center transition-colors',
            isSaved
              ? 'bg-charcoal text-warm-white border-charcoal'
              : 'bg-warm-white/90 text-charcoal border-sand hover:border-charcoal',
          )}
        >
          <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} aria-hidden />
        </button>
      </div>

      <div className="p-6 flex flex-1 flex-col">
        <p className="text-[10px] uppercase tracking-[0.22em] text-warm-gray font-semibold mb-1.5">
          {product.brand}
        </p>
        <h3 className="font-display text-xl text-charcoal leading-snug">
          <Link href={href} className="hover:text-sage-deep transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-warm-gray leading-relaxed">{product.description}</p>
        <div className="mt-auto pt-6 space-y-1.5">
          <PartnerLink product={product} />
          <Link
            href={href}
            className="flex min-h-11 items-center justify-center text-sm font-medium text-warm-gray hover:text-charcoal underline underline-offset-4 transition-colors"
          >
            Details<span className="sr-only"> about {product.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
