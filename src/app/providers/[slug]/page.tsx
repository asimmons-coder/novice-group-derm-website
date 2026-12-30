import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookingCTA } from '@/components/home/BookingCTA';
import { ProviderCard } from '@/components/providers/ProviderCard';
import { businessId, providerId } from '@/components/seo/JsonLd';
import { SchemaScript } from '@/components/seo/SchemaScript';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SignatureHeadline';
import {
  getProvider,
  providerFirstName,
  providerFullName,
  providerImage,
  providerPath,
  providerShortName,
} from '@/lib/providers';
import { pageMetadata } from '@/lib/seo';
import { providers, services, site } from '@/lib/site';
import { visibleTreatments } from '@/lib/treatments';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return providers.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const provider = getProvider((await params).slug);
  if (!provider) return {};
  const specialty = provider.schemaType === 'Physician' ? 'Dermatologist' : 'Dermatology Nurse Practitioner';
  return pageMetadata({
    title: `${providerShortName(provider)}, ${specialty} in Bloomfield Hills`,
    description: `${providerShortName(provider)} is a ${provider.role.replace('Board-Certified', 'board-certified').replace('Fellowship-Trained', 'fellowship-trained').replace(/Dermato/g, 'dermato').replace('Nurse Practitioner', 'nurse practitioner').replace('&', 'and')} at Novice Group Dermatology in Bloomfield Hills, Michigan. Training, areas of care, and appointments.`,
    path: providerPath(provider.slug),
  });
}

export default async function ProviderPage({ params }: PageProps) {
  const provider = getProvider((await params).slug);
  if (!provider) notFound();
  const path = providerPath(provider.slug);
  const isPhysician = provider.schemaType === 'Physician';
  const care = [
    ...provider.services.flatMap((slug) => {
      const service = services.find((item) => item.slug === slug);
      return service ? [{ name: service.name, href: `/services/${slug}` }] : [];
    }),
    ...visibleTreatments
      .filter((treatment) => treatment.providers.includes(provider.slug))
      .map((treatment) => ({ name: treatment.name, href: `/treatments/${treatment.slug}` })),
  ];

  return (
    <>
      <SchemaScript
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: `${site.url}${path}`,
          mainEntity: {
            '@type': isPhysician ? ['Person', 'Physician'] : 'Person',
            '@id': providerId(provider.slug),
            name: providerFullName(provider),
            honorificSuffix: provider.postNominals,
            jobTitle: provider.role,
            description: provider.bio,
            image: `${site.url}${providerImage(provider)}`,
            url: `${site.url}${path}`,
            worksFor: { '@id': businessId },
            ...(isPhysician && {
              medicalSpecialty: 'https://schema.org/Dermatology',
              telephone: site.phoneRaw,
              address: site.address.full,
            }),
          },
        }}
      />

      <section className="bg-cream pt-32 md:pt-40 pb-16 md:pb-24">
        <Container size="wide">
          <Breadcrumbs
            crumbs={[
              { name: 'Our Story', path: '/our-story' },
              { name: providerShortName(provider), path },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] max-h-[640px] w-full overflow-hidden rounded-3xl bg-sand-light shadow-xl">
                <Image
                  src={providerImage(provider)}
                  alt={`Portrait of ${providerShortName(provider)}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 520px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <SectionLabel>{provider.role}</SectionLabel>
              <h1 className="font-display text-4xl md:text-6xl text-charcoal leading-tight mb-6">
                {provider.name}
              </h1>
              <p className="font-accent text-2xl text-charcoal/85 leading-snug mb-7">{provider.headline}</p>
              <p className="text-lg text-warm-gray leading-relaxed mb-9 max-w-2xl">{provider.bio}</p>
              <div className="flex flex-wrap gap-3">
                <LinkButton href="/contact" size="lg">
                  Request an Appointment
                </LinkButton>
                <LinkButton href={site.phoneHref} variant="outline" size="lg">
                  Call {site.phone}
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section bg="warm-white" padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-6">Training and credentials</h2>
            <ul>
              {provider.credentials.map((credential) => (
                <li key={credential} className="border-b border-sand py-4 text-charcoal leading-relaxed">
                  {credential}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-6">
              Care with {providerFirstName(provider)}
            </h2>
            <ul>
              {care.map((item) => (
                <li key={item.href} className="border-b border-sand">
                  <Link href={item.href} className="flex min-h-14 items-center text-lg text-charcoal underline-offset-4 hover:underline">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section bg="cream" padding="lg">
        <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-8">Other providers</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {providers
            .filter(({ slug }) => slug !== provider.slug)
            .map((other) => (
              <ProviderCard key={other.slug} provider={other} />
            ))}
        </div>
      </Section>

      <BookingCTA primary="Make an" accent="appointment." />
    </>
  );
}
