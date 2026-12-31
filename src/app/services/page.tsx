import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { BookingCTA } from '@/components/home/BookingCTA';
import { ConcernFinder } from '@/components/services/ConcernFinder';
import { services } from '@/lib/site';
import { images } from '@/lib/images';

export const metadata = pageMetadata({
  title: 'Dermatology Services in Bloomfield Hills, MI',
  description:
    'Medical, surgical, and cosmetic dermatology and dermatopathology at a family-owned practice in Bloomfield Hills, near Birmingham and across Oakland County.',
  path: '/services',
});

const serviceImages: Record<string, string> = {
  'medical-dermatology': images.services.medical,
  'cosmetic-aesthetics': images.services.cosmetic,
  'surgical-dermatology': images.services.surgical,
  dermatopathology: images.services.pathology,
};

// Printed /services/#cosmetic style addresses from the WordPress site.
const legacyAnchors: Record<string, string> = {
  'medical-dermatology': 'genderm',
  'cosmetic-aesthetics': 'cosmetic',
  'surgical-dermatology': 'surgical',
  dermatopathology: 'dermatopathology',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }]}
        label="Services"
        primary="Complete skin care,"
        accent="under one roof."
        description="Medical, surgical, and cosmetic dermatology from one family of doctors. If you need Mohs surgery, we coordinate it with an outside surgeon."
      />

      <Section bg="cream" padding="lg">
        <div className="space-y-12">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <span id={legacyAnchors[s.slug]} aria-hidden />
              <Link
                href={`/services/${s.slug}`}
                className={`group grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="lg:col-span-6">
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                    <Image
                      src={serviceImages[s.slug]}
                      alt={s.name}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 1024px) 90vw, 600px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage-deep mb-3 block">
                    {s.short}
                  </span>
                  <h2 className="font-display text-[1.875rem] min-[375px]:text-4xl md:text-5xl text-charcoal mb-6 group-hover:text-sage-deep transition-colors">
                    {s.name}
                  </h2>
                  <p className="text-lg text-warm-gray leading-relaxed mb-8 max-w-xl">
                    {s.blurb}
                  </p>
                  <span className="text-xs uppercase tracking-widest font-semibold text-charcoal underline underline-offset-8">
                    Explore
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <ConcernFinder />
      <BookingCTA />
    </>
  );
}
