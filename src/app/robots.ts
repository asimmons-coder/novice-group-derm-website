import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// Preview hosts are kept out of search by the X-Robots-Tag header in
// next.config.ts. They must stay crawlable here, or crawlers never see it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
