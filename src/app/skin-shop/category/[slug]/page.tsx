import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Section } from '@/components/ui/Container';
import { PageHero } from '@/components/ui/PageHero';
import { pageMetadata } from '@/lib/seo';
import { categoryPages, products } from '../../catalog';
import { ProductGrid } from '../../ProductGrid';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryPages.map(({ slug }) => ({ slug }));
}

const find = (slug: string) => categoryPages.find((page) => page.slug === slug);

export async function generateMetadata({ params }: PageProps) {
  const page = find((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: `${page.title} | Skin Shop`,
    description: `${page.description} Order through our partner stores or ask at Novice Group Dermatology in Bloomfield Hills.`,
    path: `/skin-shop/category/${page.slug}`,
  });
}

export default async function CategoryRoute({ params }: PageProps) {
  const page = find((await params).slug);
  if (!page) notFound();

  return (
    <>
      <PageHero
        label="Skin Shop"
        primary={page.title}
        description={page.description}
        crumbs={[
          { name: 'Skin Shop', path: '/skin-shop' },
          { name: page.title, path: `/skin-shop/category/${page.slug}` },
        ]}
      />
      <Section bg="cream" padding="lg" className="!pt-0 md:!pt-0">
        <h2 className="sr-only">Products</h2>
        <ProductGrid items={products.filter((product) => product.category === page.category)} />
        <nav aria-label="Other categories" className="mt-14 border-t border-sand pt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            <li>
              <Link href="/skin-shop" className="inline-flex min-h-11 items-center text-sm font-semibold text-charcoal underline underline-offset-4">
                All products
              </Link>
            </li>
            {categoryPages
              .filter(({ slug }) => slug !== page.slug)
              .map(({ slug, title }) => (
                <li key={slug}>
                  <Link href={`/skin-shop/category/${slug}`} className="inline-flex min-h-11 items-center text-sm text-charcoal underline underline-offset-4">
                    {title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </Section>
    </>
  );
}
