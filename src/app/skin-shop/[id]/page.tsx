import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container, Section } from '@/components/ui/Container';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { categoryPageFor, getProduct, products } from '../catalog';
import { PartnerLink } from '../PartnerLink';
import { ProductGrid } from '../ProductGrid';
import { SaveButton } from '../SaveButton';

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const product = getProduct((await params).id);
  if (!product) return {};
  return pageMetadata({
    title: `${product.brand} ${product.name}`,
    description: `${product.summary}. Buy ${product.brand} ${product.name} through the Novice Group Dermatology partner store, or ask at our Bloomfield Hills office.`,
    path: `/skin-shop/${product.id}`,
  });
}

export default async function ProductPage({ params }: PageProps) {
  const product = getProduct((await params).id);
  if (!product) notFound();
  const category = categoryPageFor(product);
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);
  const store = product.brand === 'Revision Skincare' ? 'Revision Skincare' : 'our SkinMedica store';

  return (
    <>
      <section className="bg-cream pt-32 md:pt-40 pb-16 md:pb-24">
        <Container size="wide">
          <Breadcrumbs
            crumbs={[
              { name: 'Skin Shop', path: '/skin-shop' },
              ...(category
                ? [{ name: category.title, path: `/skin-shop/category/${category.slug}` }]
                : []),
              { name: product.name, path: `/skin-shop/${product.id}` },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="relative aspect-square max-h-[560px] w-full rounded-3xl bg-white border border-sand overflow-hidden">
              <Image
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 600px"
                className="object-contain p-8 md:p-12"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-warm-gray font-semibold mb-3">
                {product.brand}
              </p>
              <h1 className="font-display text-4xl md:text-5xl text-charcoal leading-tight mb-5">
                {product.name}
              </h1>
              <p className="text-lg text-warm-gray leading-relaxed mb-7">{product.summary}.</p>
              <ul className="space-y-3 text-charcoal mb-8">
                {product.facts.map((fact) => (
                  <li key={fact} className="flex items-start gap-3">
                    <Check size={17} className="text-sage-deep shrink-0 mt-1" aria-hidden />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
              <div className="space-y-3 max-w-md">
                <PartnerLink product={product} />
                <SaveButton productId={product.id} />
              </div>
              <p className="mt-6 max-w-md text-sm text-warm-gray leading-relaxed">
                {product.url
                  ? `Opens this product at ${store}, where you can see the price and check out.`
                  : 'Opens our SkinMedica store. Search for this product by name there. If you cannot find it, call us.'}{' '}
                To ask about buying it at the office, call{' '}
                <a href={site.phoneHref} className="font-semibold text-charcoal underline underline-offset-4">
                  {site.phone}
                </a>
                .
              </p>
              <p className="mt-4 max-w-md text-sm text-warm-gray leading-relaxed">
                Check the product label for ingredients and directions. If you are pregnant, have
                sensitive skin, or use a prescription on your skin, ask us before you start.{' '}
                <Link href="/skin-shop/orders" className="font-semibold text-charcoal underline underline-offset-4">
                  Help with a past order
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 && category && (
        <Section bg="warm-white" padding="lg">
          <h2 className="font-display text-3xl text-charcoal mb-8">More {category.title.toLowerCase()}</h2>
          <ProductGrid items={related} />
        </Section>
      )}
    </>
  );
}
