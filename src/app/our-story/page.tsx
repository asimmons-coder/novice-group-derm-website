import Image from 'next/image';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal } from '@/components/ui/Reveal';
import { BookingCTA } from '@/components/home/BookingCTA';
import { providers } from '@/lib/site';
import { ArrowLink } from '@/components/ui/Button';
import { pageMetadata } from '@/lib/seo';
import { providerFirstName, providerImage, providerPath, providerShortName } from '@/lib/providers';

export const metadata = pageMetadata({
  title: 'Our Story and Providers',
  description:
    'Meet Dr. Fred, Dr. Karlee, and Dr. Taylor Novice and Erin Koppelman, NP-C, at the family-owned Novice Group Dermatology practice in Bloomfield Hills, Michigan.',
  path: '/our-story',
});

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        label="Our Story"
        primary="A family practice,"
        accent="multiple generations deep."
        description="Dr. Fred Novice opened the practice in 1999. His daughters, Dr. Karlee and Dr. Taylor, have since joined him. All three trained at Henry Ford Hospital, and all three are board-certified dermatologists."
        crumbs={[{ name: 'Our Story', path: '/our-story' }]}
      />

      {/* Practice History Narrative */}
      <Section bg="warm-white" padding="lg" size="narrow">
        <Reveal className="text-charcoal/85 text-lg leading-relaxed space-y-6 max-w-3xl mx-auto">
          <p>
            Dr. Fred Novice completed his dermatology residency at Henry Ford Hospital
            as Chief Resident, then a dermatopathology fellowship at the University of
            Oklahoma. That second specialty shaped the practice he opened in
            Bloomfield Hills in 1999. A lab prepares the biopsy slides, and
            Dr. Fred or Dr. Taylor reads them under the microscope.
          </p>
          <p>
            Patients who came in during the early years for acne or eczema have
            since brought their children. As private equity has bought up
            dermatology practices across the country, the Novice family has chosen
            to remain independent.
          </p>
        </Reveal>
      </Section>

      {/* Providers */}
      <Section bg="cream" padding="xl" id="providers">
        <Reveal className="text-center mb-20">
          <SectionLabel align="center">The Providers</SectionLabel>
          <SignatureHeadline
            primary="Three dermatologists,"
            accent="one family."
            align="center"
            size="lg"
          />
        </Reveal>

        <div className="space-y-24">
          {providers.map((p, i) => (
            <Reveal key={p.slug}>
              {/* legacyAnchor is the WordPress id; slug is the id this site used first. */}
              <span id={p.slug} aria-hidden />
              <div
                id={p.legacyAnchor}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="lg:col-span-5">
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-xl bg-sand-light">
                    <Image
                      src={providerImage(p)}
                      alt={`Portrait of ${providerShortName(p)}`}
                      fill
                      sizes="(max-width: 1024px) 90vw, 480px"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-6 inline-flex items-center gap-3 bg-warm-white border border-sand rounded-full px-5 py-2.5 shadow-sm">
                    <span className="font-display text-gold-deep text-xl">{p.badge}</span>
                    <span className="text-[10px] uppercase tracking-[0.15em] text-warm-gray font-semibold">
                      {p.badgeLabel}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <SectionLabel>{p.role}</SectionLabel>
                  <h3 className="font-display text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
                    {p.name}
                  </h3>
                  <p className="font-accent text-2xl text-charcoal/80 mb-8 max-w-xl">
                    {p.headline}
                  </p>
                  <p className="text-lg text-warm-gray leading-relaxed mb-10 max-w-2xl">
                    {p.bio}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 mb-10 max-w-2xl">
                    {p.credentials.map((c) => (
                      <div
                        key={c}
                        className="flex items-start gap-3 py-2 border-b border-sand text-sm text-charcoal/75"
                      >
                        <span className="mt-1.5 inline-block h-1 w-1 rounded-full bg-gold shrink-0" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mb-10">
                    <ArrowLink href={providerPath(p.slug)}>About {providerFirstName(p)}</ArrowLink>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {p.specialties.map((s) => (
                      <span
                        key={s}
                        className="px-4 py-2 bg-sage-light text-charcoal text-xs font-semibold rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Our Approach */}
      <Section bg="deep-brown" padding="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <Reveal className="lg:col-span-5">
            <SectionLabel tone="gold">Our Approach</SectionLabel>
            <SignatureHeadline
              primary="Continuity is"
              accent="the whole point."
              size="lg"
              className="[&_*]:text-warm-white"
            />
          </Reveal>

          <Reveal className="lg:col-span-7 space-y-6 text-cream/80 text-lg leading-relaxed">
            <p>
              Medical, cosmetic, and most surgical care happen in one office, with
              the dermatologists you already know.
            </p>
            <p>
              When you need a biopsy, a lab processes the slides and Dr. Fred or
              Dr. Taylor reads them. When you need Mohs surgery, we coordinate it
              with an outside surgeon and stay involved in your follow-up.
            </p>
          </Reveal>
        </div>
      </Section>

      <BookingCTA />
    </>
  );
}
