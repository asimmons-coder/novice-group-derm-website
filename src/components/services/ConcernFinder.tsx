import Link from 'next/link';
import { Section } from '@/components/ui/Container';
import { treatmentHref } from '@/lib/treatments';

const medical = [
  { label: 'Acne and acne scars', href: treatmentHref('acne-and-acne-scars', 'medical-dermatology') },
  { label: 'A new or changing spot', href: treatmentHref('skin-cancer-screening', 'medical-dermatology') },
  { label: 'Hair loss', href: treatmentHref('hair-loss-prp', 'medical-dermatology') },
  { label: 'Rashes, eczema, and psoriasis', href: '/services/medical-dermatology' },
  { label: 'Warts', href: '/services/medical-dermatology' },
  { label: 'Cysts, moles, and ear lobe repair', href: '/services/surgical-dermatology' },
];

const cosmetic = [
  { label: 'Lines and wrinkles', href: treatmentHref('botox-dysport', 'cosmetic-aesthetics') },
  { label: 'Lost volume', href: '/services/cosmetic-aesthetics' },
  { label: 'Fullness under the chin', href: '/services/cosmetic-aesthetics' },
  { label: 'Uneven tone or texture', href: '/services/cosmetic-aesthetics' },
  { label: 'Unwanted hair', href: '/services/cosmetic-aesthetics' },
];

export function ConcernFinder() {
  return (
    <Section bg="warm-white" padding="md">
      <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-10">Find care by concern</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {[
          { title: 'Medical', items: medical },
          { title: 'Cosmetic', items: cosmetic },
        ].map((group) => (
          <div key={group.title}>
            <h3 className="font-display text-xl text-charcoal mb-4">{group.title}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-sand bg-cream px-5 py-2 text-sm text-charcoal transition-colors hover:border-sage-deep hover:bg-sage-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
