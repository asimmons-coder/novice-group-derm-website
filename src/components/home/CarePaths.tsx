import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/ui/Container';
import { getTreatment } from '@/lib/treatments';

const paths = [
  {
    title: 'I am a new patient',
    body: 'Insurance, forms, what to bring, and how to get on the schedule.',
    href: '/patient-resources',
  },
  {
    title: 'I want a cosmetic visit',
    body: 'Botox, fillers, lasers, peels, and microneedling with a dermatologist.',
    href: '/services/cosmetic-aesthetics',
  },
  {
    title: 'My teenager has acne',
    body: 'Care for active breakouts, and for the marks and scars they leave.',
    href: getTreatment('acne-and-acne-scars')
      ? '/treatments/acne-and-acne-scars'
      : '/services/medical-dermatology',
  },
  {
    title: 'I need to reorder a product',
    body: 'Find SkinMedica and Revision Skincare products by name.',
    href: '/skin-shop',
  },
];

export function CarePaths() {
  return (
    <Section bg="warm-white" padding="sm">
      <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-8">Start here</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {paths.map((path) => (
          <li key={path.title}>
            <Link
              href={path.href}
              className="group flex h-full flex-col rounded-2xl border border-sand bg-cream p-6 transition-colors hover:border-sage-deep"
            >
              <span className="font-display text-xl leading-snug text-charcoal">{path.title}</span>
              <span className="mt-2 mb-5 text-sm leading-relaxed text-warm-gray">{path.body}</span>
              <ArrowRight
                size={18}
                aria-hidden
                className="mt-auto text-sage-deep transition-transform group-hover:translate-x-1"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
