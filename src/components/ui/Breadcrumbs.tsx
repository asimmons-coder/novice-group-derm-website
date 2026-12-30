import Link from 'next/link';
import { SchemaScript } from '@/components/seo/SchemaScript';
import { site } from '@/lib/site';

export interface Crumb {
  name: string;
  path: string;
}

interface Props {
  crumbs: Crumb[];
}

// Visible trail and matching BreadcrumbList markup from the same data.
export function Breadcrumbs({ crumbs }: Props) {
  const trail = [{ name: 'Home', path: '/' }, ...crumbs];

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <SchemaScript
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: trail.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: `${site.url}${crumb.path === '/' ? '' : crumb.path}`,
          })),
        }}
      />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-warm-gray">
        {trail.map((crumb, index) => {
          const isCurrent = index === trail.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden>/</span>}
              {isCurrent ? (
                <span aria-current="page" className="text-charcoal">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path} className="py-1 underline-offset-4 hover:text-charcoal hover:underline">
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
