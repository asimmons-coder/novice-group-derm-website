import { SchemaScript } from './SchemaScript';
import { providers, services, site } from '@/lib/site';
import { providerPath } from '@/lib/providers';

export const businessId = `${site.url}/#practice`;

export function providerId(slug: string) {
  return `${site.url}${providerPath(slug)}#person`;
}

// Site-wide facts about the practice. Page-level markup (FAQ, breadcrumbs,
// provider, article) lives with the page that shows it. No ratings and no plan
// names: Google does not allow self-published review markup for a local business,
// and the insurance list is unconfirmed.
export function JsonLd() {
  return (
    <SchemaScript
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${site.url}/#website`,
            url: site.url,
            name: site.name,
            publisher: { '@id': businessId },
            inLanguage: 'en-US',
          },
          {
            '@type': 'MedicalClinic',
            '@id': businessId,
            name: site.name,
            legalName: site.legal,
            description:
              'Family-owned dermatology practice offering medical, surgical, and cosmetic dermatology and dermatopathology in Bloomfield Hills, Michigan.',
            url: site.url,
            telephone: site.phoneRaw,
            faxNumber: site.faxRaw,
            email: site.email,
            image: `${site.url}/og-image.jpg`,
            logo: `${site.url}/icon-512.png`,
            medicalSpecialty: 'https://schema.org/Dermatology',
            sameAs: [site.social.facebook, site.social.instagram],
            hasMap: site.googleMaps,
            address: {
              '@type': 'PostalAddress',
              streetAddress: site.address.street,
              addressLocality: site.address.city,
              addressRegion: site.address.state,
              postalCode: site.address.zip,
              addressCountry: 'US',
            },
            geo: { '@type': 'GeoCoordinates', ...site.geo },
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '08:30',
              closes: '17:00',
            },
            areaServed: ['Bloomfield Hills', 'Birmingham', 'Oakland County'].map((name) => ({
              '@type': 'Place',
              name: `${name}, Michigan`,
            })),
            availableService: services.map((service) => ({
              '@type': 'MedicalProcedure',
              name: service.name,
              url: `${site.url}/services/${service.slug}`,
            })),
            employee: providers.map((provider) => ({ '@id': providerId(provider.slug) })),
          },
          ...providers.map((provider) => ({
            '@type': provider.schemaType === 'Physician' ? ['Person', 'Physician'] : 'Person',
            '@id': providerId(provider.slug),
            name: provider.name.split(',')[0],
            honorificSuffix: provider.postNominals,
            jobTitle: provider.role,
            url: `${site.url}${providerPath(provider.slug)}`,
            worksFor: { '@id': businessId },
          })),
        ],
      }}
    />
  );
}
