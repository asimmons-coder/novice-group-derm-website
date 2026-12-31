import type { NextConfig } from 'next';
import { legacyRedirects } from './src/lib/legacy-redirects';

// Any host that is not the real domain (vercel.app, preview URLs, localhost) is
// kept out of search. This is host-based because the shared vercel.app address
// is served by a "production" deployment.
const productionHost = '(?:www\\.)?novicegroupderm\\.com';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The WordPress site used trailing slashes. Next's own slash redirect runs
  // before ours and would turn every legacy URL into two hops, so it is off and
  // the last rule in redirects() does the same job for everything else.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      ...legacyRedirects,
      { source: '/:path+/', destination: '/:path+', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/:path*',
        missing: [{ type: 'host', value: productionHost }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

export default nextConfig;
