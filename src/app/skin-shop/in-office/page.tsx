import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { InOfficeShop } from './InOfficeShop';

// For a QR code displayed at the office. Kept out of search because it repeats
// the main shop.
export const metadata = pageMetadata({
  title: 'In-Office Skin Shop',
  description: 'Find a product from your visit and order it through our partner stores.',
  path: '/skin-shop/in-office',
  noindex: true,
});

export default function InOfficePage() {
  return (
    <div className="bg-cream pt-28 md:pt-36 pb-16">
      <Container size="narrow">
        <h1 className="font-display text-4xl text-charcoal leading-tight mb-3">
          Find a product from your visit
        </h1>
        <p className="text-warm-gray leading-relaxed mb-8">
          Order from the brand&rsquo;s store, or save a product and come back to it on this phone. To buy
          something today, ask at the front desk.
        </p>
        <InOfficeShop />
        <p className="mt-10 text-sm text-warm-gray leading-relaxed">
          Questions later? Call{' '}
          <a href={site.phoneHref} className="font-semibold text-charcoal underline underline-offset-4">
            {site.phone}
          </a>{' '}
          or see{' '}
          <Link href="/skin-shop/orders" className="font-semibold text-charcoal underline underline-offset-4">
            help with orders
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
