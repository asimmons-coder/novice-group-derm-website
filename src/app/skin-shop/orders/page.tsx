import Link from 'next/link';
import { Section } from '@/components/ui/Container';
import { PageHero } from '@/components/ui/PageHero';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { skinMedicaAccountLinks, storeLinks } from '../catalog';

export const metadata = pageMetadata({
  title: 'Skin Shop Orders and Accounts',
  description:
    'Where to find a past skincare order, sign in to a partner store, or ask about a product Novice Group Dermatology no longer lists.',
  path: '/skin-shop/orders',
});

const link = 'font-semibold text-charcoal underline underline-offset-4';

export default function OrdersPage() {
  return (
    <>
      <PageHero
        label="Skin Shop"
        primary="Orders and accounts"
        description="Our website does not take payments or hold shop accounts. The brand stores handle checkout, shipping, and returns."
        crumbs={[
          { name: 'Skin Shop', path: '/skin-shop' },
          { name: 'Orders and accounts', path: '/skin-shop/orders' },
        ]}
      />
      <Section bg="cream" padding="lg" size="narrow" className="!pt-0 md:!pt-0">
        <div className="space-y-12 text-lg text-warm-gray leading-relaxed">
          <section>
            <h2 className="font-display text-3xl text-charcoal mb-4">SkinMedica orders</h2>
            <p>
              <a href={skinMedicaAccountLinks.orders} target="_blank" rel="noopener" className={link}>
                Check an order
              </a>{' '}
              or{' '}
              <a href={skinMedicaAccountLinks.account} target="_blank" rel="noopener" className={link}>
                sign in to your account
              </a>{' '}
              at our SkinMedica store.
            </p>
          </section>
          <section>
            <h2 className="font-display text-3xl text-charcoal mb-4">Revision Skincare orders</h2>
            <p>
              Use the link in your order email, or{' '}
              <a href={storeLinks['Revision Skincare']} target="_blank" rel="noopener" className={link}>
                go to the Revision Skincare store
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="font-display text-3xl text-charcoal mb-4">Accounts on our old website</h2>
            <p>
              Logins from our previous website no longer work. If you need a record of something you
              bought from us, call{' '}
              <a href={site.phoneHref} className={link}>
                {site.phone}
              </a>
              .
            </p>
          </section>
          {/* Old product addresses for LYTERA and LUMIVIVE land here. */}
          <section id="not-listed">
            <h2 className="font-display text-3xl text-charcoal mb-4">Products we no longer list</h2>
            <p className="mb-4">
              LUMIVIVE System is not in our Skin Shop, but our SkinMedica store{' '}
              <a href={skinMedicaAccountLinks.lumivive} target="_blank" rel="noopener" className={link}>
                still carries it
              </a>
              .
            </p>
            <p>
              The page we used for Lytera 2.0 has been removed by the SkinMedica store. Call us and we
              can talk about what to use instead.
            </p>
          </section>
          <p>
            <Link href="/skin-shop" className={link}>
              Back to the Skin Shop
            </Link>
          </p>
        </div>
      </Section>
    </>
  );
}
