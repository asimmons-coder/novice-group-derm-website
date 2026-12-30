import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookingCTA } from '@/components/home/BookingCTA';
import { ProviderCard } from '@/components/providers/ProviderCard';
import { businessId } from '@/components/seo/JsonLd';
import { SchemaScript } from '@/components/seo/SchemaScript';
import { Accordion } from '@/components/ui/Accordion';
import { LinkButton } from '@/components/ui/Button';
import { Section } from '@/components/ui/Container';
import { PageHero } from '@/components/ui/PageHero';
import { SectionLabel } from '@/components/ui/SignatureHeadline';
import { clsx } from '@/lib/clsx';
import { getProvider } from '@/lib/providers';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { getTreatment, isDraftTreatment, visibleTreatments } from '@/lib/treatments';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleTreatments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const treatment = getTreatment((await params).slug);
  if (!treatment) return {};
  return pageMetadata({
    title: treatment.metaTitle,
    description: treatment.metaDescription,
    path: `/treatments/${treatment.slug}`,
    noindex: isDraftTreatment(treatment.slug),
  });
}

export default async function TreatmentPage({ params }: PageProps) {
  const treatment = getTreatment((await params).slug);
  if (!treatment) notFound();
  const path = `/treatments/${treatment.slug}`;

  return (
    <>
      {isDraftTreatment(treatment.slug) && (
        <p className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full bg-charcoal px-5 py-2.5 text-xs font-semibold text-warm-white shadow-xl md:bottom-6">
          Draft for physician review
        </p>
      )}
      <SchemaScript
        data={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: treatment.metaTitle,
          description: treatment.metaDescription,
          url: `${site.url}${path}`,
          inLanguage: 'en-US',
          about: treatment.about.names.map((name) => ({ '@type': treatment.about.type, name })),
          mainEntity: {
            '@type': 'Service',
            name: treatment.name,
            provider: { '@id': businessId },
            areaServed: 'Oakland County, Michigan',
          },
          publisher: { '@id': businessId },
          citation: treatment.sources.map(({ url }) => url),
        }}
      />

      <PageHero
        label="Bloomfield Hills, Michigan"
        primary={treatment.primary}
        accent={treatment.accent}
        description={treatment.lead}
        crumbs={[
          { name: 'Services', path: '/services' },
          { name: treatment.name, path },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/contact" size="lg">
            Request an Appointment
          </LinkButton>
          <LinkButton href={site.phoneHref} variant="outline" size="lg">
            Call {site.phone}
          </LinkButton>
        </div>
      </PageHero>

      <Section bg="warm-white" padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-14">
            {[treatment.concern, treatment.evaluation].map((block) => (
              <div key={block.heading}>
                <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-5">{block.heading}</h2>
                <div className="space-y-5 text-lg text-warm-gray leading-relaxed">
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-5">
            <div
              className={clsx(
                'relative overflow-hidden rounded-3xl bg-sand-light shadow-xl',
                treatment.imageLandscape ? 'aspect-[4/3]' : 'aspect-[4/5]',
              )}
            >
              <Image
                src={treatment.image}
                alt={treatment.imageAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 480px"
                className={clsx('object-cover', treatment.imagePosition)}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section bg="cream" padding="lg">
        <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-10">{treatment.optionsHeading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {treatment.options.map((option) => (
            <div key={option.name} className="bg-warm-white border border-sand rounded-3xl p-8">
              <h3 className="font-display text-2xl text-charcoal mb-3">{option.name}</h3>
              <p className="text-warm-gray leading-relaxed">{option.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 border-l-2 border-sage-deep bg-sage-light p-6 md:p-8">
          <h3 className="text-base font-semibold text-charcoal mb-2">Before you decide</h3>
          <p className="text-charcoal leading-relaxed">{treatment.safety}</p>
        </div>
      </Section>

      <Section bg="warm-white" padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <SectionLabel>Your Visit</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-6">What to expect</h2>
            <ol className="space-y-5">
              {treatment.visit.map((step, index) => (
                <li key={step} className="flex gap-5 text-lg text-warm-gray leading-relaxed">
                  <span aria-hidden className="font-display text-2xl text-sage-deep">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionLabel>Your Doctors</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-4">Who you can see</h2>
            <p className="text-lg text-warm-gray leading-relaxed mb-6">{treatment.providerNote}</p>
            <div className="space-y-3">
              {treatment.providers.map((slug) => {
                const provider = getProvider(slug);
                return provider ? <ProviderCard key={slug} provider={provider} /> : null;
              })}
            </div>
          </div>
        </div>
      </Section>

      <Section bg="cream" padding="lg" size="narrow">
        <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-6">Common questions</h2>
        <Accordion items={treatment.faqs} />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-sand pt-10">
          <div>
            <h2 className="font-display text-xl text-charcoal mb-3">Related pages</h2>
            <ul>
              {treatment.related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center text-charcoal underline underline-offset-4">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-xl text-charcoal mb-3">Sources</h2>
            <ul className="space-y-2 text-sm">
              {treatment.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener" className="text-charcoal underline underline-offset-4">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 text-sm text-warm-gray leading-relaxed">
          This page is general information and does not replace an exam. For advice about your own skin,
          call {site.phone}.
        </p>
      </Section>

      <BookingCTA primary="Talk with" accent="a dermatologist." />
    </>
  );
}
