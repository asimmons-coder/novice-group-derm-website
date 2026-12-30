import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { BookingCTA } from '@/components/home/BookingCTA';
import { ProviderCard } from '@/components/providers/ProviderCard';
import { businessId } from '@/components/seo/JsonLd';
import { SchemaScript } from '@/components/seo/SchemaScript';
import { getProvider } from '@/lib/providers';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import {
  posts,
  getPost,
  postByline,
  formatPostDate,
} from '@/lib/posts';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return { title: 'Article not found' };
  }

  const metadata = pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: post.date, images: [{ url: post.image }] },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    notFound();
  }

  const provider = getProvider(post.providerSlug);
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: `${site.url}${post.image}`,
    url: `${site.url}/blog/${post.slug}`,
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    author: { '@type': 'Organization', '@id': businessId, name: site.name, url: site.url },
    publisher: { '@type': 'Organization', '@id': businessId, name: site.name, url: site.url },
  };

  return (
    <>
      <SchemaScript data={articleLd} />

      <PageHero
        label="Blog & Education"
        primary={post.title}
        description={`${formatPostDate(post.date)} · ${postByline}`}
        crumbs={[
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <Section bg="cream" padding="xl" size="narrow">
        <Reveal>
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl mb-12">
            <Image
              src={post.image}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 92vw, 720px"
              className="object-cover"
            />
          </div>
          <div className="space-y-5 text-warm-gray text-lg leading-relaxed">
            {post.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-12 text-sm text-warm-gray leading-relaxed border-t border-sand pt-8">
            This article is for education only. It is not a diagnosis or a treatment
            plan. For personal advice, call our office at {site.phone}.
          </p>
          {provider && (
            <div className="mt-10 max-w-lg">
              <ProviderCard provider={provider} />
            </div>
          )}
        </Reveal>
      </Section>

      <BookingCTA />
    </>
  );
}
