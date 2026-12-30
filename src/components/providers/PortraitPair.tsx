import Image from 'next/image';
import Link from 'next/link';
import { getProvider, providerImage, providerPath, providerShortName } from '@/lib/providers';

interface Props {
  slugs: string[];
}

export function PortraitPair({ slugs }: Props) {
  const people = slugs.flatMap((slug) => getProvider(slug) ?? []);
  return (
    <ul className="mb-12 grid grid-cols-2 gap-4 md:gap-6">
      {people.map((provider) => (
        <li key={provider.slug}>
          <Link href={providerPath(provider.slug)} className="group block text-center">
            <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl md:rounded-3xl bg-sand-light shadow-lg">
              <Image
                src={providerImage(provider)}
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 768px) 45vw, 350px"
                className="object-cover object-top"
              />
            </span>
            <span className="mt-4 block font-display text-lg md:text-2xl text-charcoal underline decoration-sand underline-offset-4 transition-colors group-hover:text-sage-deep">
              {providerShortName(provider)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
