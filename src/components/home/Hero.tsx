import Image from 'next/image';
import { Cormorant_Garamond } from 'next/font/google';
import { LinkButton } from '@/components/ui/Button';
import { site } from '@/lib/site';
import { clsx } from '@/lib/clsx';

// Loaded here, not in the root layout, so only the homepage downloads it.
const cormorantItalic = Cormorant_Garamond({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  display: 'swap',
});

function HeroCopy() {
  return (
    <div className="hero-rise max-w-xl">
      <p className="mb-4 text-xs sm:mb-6 font-semibold uppercase tracking-[0.3em] text-gold-deep sm:tracking-[0.4em]">
        Bloomfield Hills, Michigan
      </p>
      <h1 className="mb-5 sm:mb-6 font-display text-[2.875rem] leading-[1.04] tracking-tight text-charcoal sm:text-6xl lg:mb-7 lg:text-[3.375rem] xl:text-[4rem] min-[90rem]:text-7xl 2xl:text-[4.75rem]">
        Love your skin,
        <br />
        <span className={clsx(cormorantItalic.className, 'text-[1.1em] leading-[0.95] tracking-[-0.015em] text-taupe-deep')}>
          from generation
        </span>
        <br />
        to generation.
      </h1>
      <p className="mb-7 max-w-md text-base leading-relaxed text-charcoal/75 sm:text-lg lg:mb-9 lg:max-w-[25rem] xl:max-w-[27rem] min-[90rem]:max-w-lg min-[90rem]:text-xl">
        A private, family-owned practice led by a <span className="whitespace-nowrap">father-daughter</span>{' '}
        trio of <span className="whitespace-nowrap">board-certified</span> dermatologists. Medical, surgical, and cosmetic care for all ages.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 lg:flex-col lg:items-start min-[90rem]:flex-row">
        <LinkButton href="/contact" variant="dark" size="lg" withArrow>
          Request an Appointment
        </LinkButton>
        <LinkButton href={site.phoneHref} variant="outline" size="lg">
          Call {site.phone}
        </LinkButton>
      </div>
    </div>
  );
}

// The doctors are cut out of the original photo (images/providers-trio.jpg), with
// their own soft shadows, so the page background is the wall behind them. The coats
// run off the bottom of the section, which must stay the bottom edge of the image.
export function Hero() {
  return (
    <section className="hero-backdrop relative isolate overflow-hidden lg:flex lg:h-[88vh] lg:max-h-[960px] lg:min-h-[680px] lg:items-center">
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-[6.5rem] md:px-10 md:pt-32 lg:px-16 lg:pt-24">
        <HeroCopy />
      </div>
      <Image
        src="/images/hero-doctors.webp"
        alt="Drs. Taylor, Fred, and Karlee Novice of Novice Group Dermatology"
        width={2000}
        height={1371}
        preload
        sizes="(min-width: 1931px) 1120px, (min-width: 1536px) 58vw, (min-width: 1024px) 61vw, (min-width: 768px) 88vw, 108vw"
        className="relative -mx-[4vw] mt-3 h-auto w-[108vw] max-w-none md:mt-4 md:ml-auto md:mr-[-2vw] md:w-[88vw] lg:absolute lg:bottom-0 lg:right-[max(0px,calc((100vw-1920px)/2))] lg:m-0 lg:w-[61vw] lg:max-w-[1120px] 2xl:w-[58vw]"
      />
    </section>
  );
}
