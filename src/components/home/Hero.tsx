import Image from 'next/image';
import { LinkButton } from '@/components/ui/Button';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal';

const HERO_IMAGE = '/images/hero-family.jpg';

function HeroCopy() {
  return (
    <StaggerGroup className="max-w-xl">
      <StaggerItem>
        <span className="inline-block text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6">
          Est. 1999, Bloomfield Hills, MI
        </span>
      </StaggerItem>

      <StaggerItem>
        <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-charcoal mb-7">
          Love your skin,
          <br />
          <span className="font-[family-name:var(--font-accent)] font-normal text-warm-gray">
            from generation
          </span>
          <br />
          to generation.
        </h1>
      </StaggerItem>

      <StaggerItem>
        <p className="text-lg md:text-xl text-charcoal/75 mb-9 leading-relaxed max-w-lg">
          A private, family-owned practice led by a father-daughter trio of
          board-certified dermatologists. World-class medical, surgical,
          and cosmetic care since 1999.
        </p>
      </StaggerItem>

      <StaggerItem>
        <div className="flex flex-col sm:flex-row gap-4">
          <LinkButton href="/contact" variant="dark" size="lg" withArrow>
            Schedule a Visit
          </LinkButton>
          <LinkButton href="/services" variant="outline" size="lg">
            Explore Services
          </LinkButton>
        </div>
      </StaggerItem>
    </StaggerGroup>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-28 pb-16 md:pt-36 md:pb-24 lg:min-h-[88vh] lg:flex lg:items-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 12% 20%, rgba(143,166,143,0.09) 0%, transparent 45%), radial-gradient(circle at 88% 80%, rgba(196,162,101,0.10) 0%, transparent 48%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <HeroCopy />
          </div>

          <Reveal className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[6/5] w-full overflow-hidden rounded-3xl border border-sand bg-warm-white shadow-2xl">
              <Image
                src={HERO_IMAGE}
                alt="Drs. Taylor, Fred, and Karlee Novice of Novice Group Dermatology"
                fill
                priority
                sizes="(max-width: 1024px) 95vw, 48vw"
                className="object-cover object-[center_18%]"
              />
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal
        delay={0.4}
        aria-hidden
        className="absolute right-[-10%] top-[18%] hidden lg:block w-96 h-96 rounded-full border border-gold/25 pointer-events-none"
      >
        <span className="sr-only">decoration</span>
      </Reveal>
      <Reveal
        delay={0.6}
        aria-hidden
        className="absolute right-[6%] bottom-[8%] hidden lg:block w-64 h-64 rounded-full border border-taupe/30 pointer-events-none"
      >
        <span className="sr-only">decoration</span>
      </Reveal>
    </section>
  );
}
