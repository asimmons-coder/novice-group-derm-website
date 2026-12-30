import type { MetadataRoute } from 'next';
import { categoryPages, products } from '@/app/skin-shop/catalog';
import { posts } from '@/lib/posts';
import { providerPath } from '@/lib/providers';
import { providers, services, site } from '@/lib/site';
import { isDraftTreatment, visibleTreatments } from '@/lib/treatments';

// Only indexable pages. Drafts and the in-office shop page are left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/our-story',
    ...providers.map(({ slug }) => providerPath(slug)),
    '/services',
    ...services.map(({ slug }) => `/services/${slug}`),
    ...visibleTreatments
      .filter(({ slug }) => !isDraftTreatment(slug))
      .map(({ slug }) => `/treatments/${slug}`),
    '/patient-resources',
    '/contact',
    '/skin-shop',
    ...categoryPages.map(({ slug }) => `/skin-shop/category/${slug}`),
    ...products.map(({ id }) => `/skin-shop/${id}`),
    '/skin-shop/orders',
    '/blog',
    '/privacy',
    '/terms',
    '/accessibility',
  ];

  return [
    ...paths.map((path) => ({ url: `${site.url}${path}` })),
    ...posts.map((post) => ({ url: `${site.url}/blog/${post.slug}`, lastModified: post.date })),
  ];
}
