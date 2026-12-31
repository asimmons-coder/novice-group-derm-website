import Link from 'next/link';
import { clsx } from '@/lib/clsx';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

// The supplied artwork, unedited: Novice-N.svg and Novice-N-Light.svg share this
// path and differ only in fill, which is our charcoal and warm white.
function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="-4 -4 357 218" fill="currentColor" aria-hidden className={className}>
      <path d="M0 26 C12 8 32 0 59 0 C153 0 200 99 266 177 L266 37 C266 11 264 3 241 2 L241 0.5 H298 V2 C275 3 273 12 273 37 V184 Q282 193 296 199 C245 185 142 12 62 4 C145 23 230 205 309 205 Q333 205 349 186 C336 205 318 210 299 210 C225 210 168 119 105 43 V165 C105 192 109 199 132 200 V202 H73 V200 C96 199 99 190 99 165 V37 C73 2 26 -6 0 26Z" />
    </svg>
  );
}

export function Logo({ variant = 'dark', className }: LogoProps) {
  const isDark = variant === 'dark';
  return (
    <Link
      href="/"
      className={clsx(
        'inline-flex min-h-11 items-center gap-3.5 max-[359px]:gap-2',
        isDark ? 'text-charcoal' : 'text-warm-white',
        className,
      )}
    >
      <Monogram className="mt-1.5 h-9 w-[59px] shrink-0 md:h-10 md:w-[65.5px]" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight max-[359px]:text-lg">Novice Group</span>
        <span
          className={clsx(
            'mt-1 text-[10px] font-semibold uppercase tracking-[0.25em]',
            isDark ? 'text-warm-gray' : 'text-cream/70',
          )}
        >
          Dermatology
        </span>
        <span className="sr-only">, home</span>
      </span>
    </Link>
  );
}
