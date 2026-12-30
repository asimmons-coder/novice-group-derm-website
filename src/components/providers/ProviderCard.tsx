import Image from 'next/image';
import Link from 'next/link';
import { providerImage, providerPath, providerShortName, type Provider } from '@/lib/providers';

interface Props {
  provider: Provider;
}

export function ProviderCard({ provider }: Props) {
  return (
    <Link
      href={providerPath(provider.slug)}
      className="group flex items-center gap-5 bg-warm-white border border-sand rounded-2xl p-4 hover:border-sage-deep transition-colors"
    >
      <span className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-sand-light">
        <Image src={providerImage(provider)} alt="" fill sizes="80px" className="object-cover object-top" />
      </span>
      <span className="min-w-0">
        <span className="block font-display text-xl text-charcoal group-hover:text-sage-deep transition-colors">
          {providerShortName(provider)}
        </span>
        <span className="mt-1 block text-sm text-warm-gray">{provider.role}</span>
      </span>
    </Link>
  );
}
