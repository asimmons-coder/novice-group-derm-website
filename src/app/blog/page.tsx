import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { BookingCTA } from '@/components/home/BookingCTA';
import {
  posts,
  formatPostDate,
} from '@/lib/posts';

export const metadata = pageMetadata({
  title: 'Skin Health Articles',
  description:
    'Plain-language articles on skin cancer checks, biopsies, and cosmetic treatment from Novice Group Dermatology in Bloomfield Hills, Michigan.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Blog', path: '/blog' }]}
        label="Blog & Education"
        primary="Skin notes,"
        accent="for patients."
        description="Practical guidance on skin checks, biopsies, and cosmetic treatment."
      />

      <Section bg="cream" padding="xl">
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => {
            return (
              <StaggerItem key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col bg-warm-white rounded-3xl overflow-hidden border border-sand hover:-translate-y-1 hover:shadow-xl transition-all duration-500"
                >
                  <div className="p-7 flex flex-col flex-1">
                    <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-sage-deep mb-3">
                      {formatPostDate(post.date)}
                    </p>
                    <h2 className="font-display text-2xl text-charcoal mb-3 group-hover:text-sage-deep transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-warm-gray leading-relaxed mb-6 flex-1">
                      {post.description}
                    </p>
                    <span className="text-sm font-semibold text-sage-deep">Read the note</span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Section>

      <BookingCTA />
    </>
  );
}
