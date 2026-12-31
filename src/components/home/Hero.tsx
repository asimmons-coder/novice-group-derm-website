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
    <div className="hero-copy hero-rise max-w-xl">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep sm:mb-6 sm:tracking-[0.4em] lg:mb-5 min-[90rem]:mb-6">
        Bloomfield Hills, Michigan
      </p>
      <h1 className="mb-5 font-display text-[2.875rem] max-[359px]:text-[2.375rem] leading-[1.04] tracking-tight text-charcoal sm:mb-6 sm:text-6xl md:text-7xl lg:text-[3.375rem] xl:text-[3.625rem] min-[90rem]:text-7xl 2xl:text-[4.75rem] min-[137.5rem]:text-[5.25rem]">
        Love your skin,
        <br />
        <span className={clsx(cormorantItalic.className, 'text-[1.1em] leading-[0.95] tracking-[-0.015em] text-taupe-deep')}>
          from generation
        </span>
        <br />
        to generation.
      </h1>
      <p className="mb-7 max-w-md text-base leading-relaxed text-charcoal/75 sm:text-lg lg:mb-8 lg:max-w-[22rem] xl:max-w-[26rem] min-[90rem]:mb-9 min-[90rem]:max-w-lg min-[90rem]:text-xl">
        A private, family-owned practice led by a <span className="whitespace-nowrap">father-daughter</span>{' '}
        trio of <span className="whitespace-nowrap">board-certified</span> dermatologists. Medical, surgical, and cosmetic care for all ages.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 md:flex-col md:items-start xl:flex-row xl:gap-3 min-[90rem]:gap-4">
        <LinkButton href="/contact" variant="primary" size="lg" withArrow className="max-[359px]:px-4 max-[359px]:tracking-wider xl:max-[90rem]:px-6">
          Request an Appointment
        </LinkButton>
        <LinkButton href={site.phoneHref} variant="outline" size="lg" className="max-[359px]:px-4 max-[359px]:tracking-wider xl:max-[90rem]:px-6">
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
    <section className="hero-backdrop relative isolate overflow-hidden lg:flex lg:h-[88vh] lg:max-h-[max(960px,calc(960px+(100vw-1920px)*0.28))] lg:min-h-[680px] lg:items-center">
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-[6.5rem] md:px-10 md:pt-28 lg:px-16 lg:pt-24">
        <HeroCopy />
      </div>
      <Image
        src="/images/hero-doctors.webp"
        alt="Drs. Taylor, Fred, and Karlee Novice of Novice Group Dermatology"
        width={2000}
        height={1371}
        preload
        sizes="(min-width: 1920px) calc(1120px + (100vw - 1920px) * 0.28), (min-width: 1536px) 58vw, (min-width: 1280px) 59vw, (min-width: 1024px) 60vw, (min-width: 768px) 84vw, 108vw"
        className="hero-photo relative -mx-[4vw] mt-3 h-auto w-[108vw] max-w-none md:-mt-20 md:ml-auto md:mr-[-2vw] md:w-[84vw] lg:absolute lg:bottom-0 lg:right-[max(0px,calc((100vw-1920px)*0.16))] lg:m-0 lg:w-[60vw] xl:w-[59vw] 2xl:w-[58vw] min-[120rem]:w-[calc(1120px+(100vw-1920px)*0.28)]"
      />
    </section>
  );
}
