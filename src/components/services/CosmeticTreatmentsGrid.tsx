'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { clsx } from '@/lib/clsx';

export interface CosmeticTreatmentItem {
  name: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  description: string;
  detail: string;
  meta: string;
}

export function CosmeticTreatmentsGrid({
  treatments,
}: {
  treatments: CosmeticTreatmentItem[];
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <Section bg="cream" padding="xl">
      <Reveal className="text-center mb-14">
        <SectionLabel align="center">Treatments</SectionLabel>
        <SignatureHeadline
          primary="An artist’s hand,"
          accent="a clinician’s precision."
          align="center"
          size="lg"
        />
        <p className="mt-4 text-sm text-warm-gray max-w-xl mx-auto">
          Hover or tap any treatment to preview typical visit time and recovery.
        </p>
      </Reveal>

      <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {treatments.map((t) => {
          const isOpen = expanded === t.name;
          return (
            <StaggerItem key={t.name}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpanded(isOpen ? null : t.name)}
                className={clsx(
                  'group w-full h-full text-left bg-warm-white rounded-3xl overflow-hidden border transition-all duration-500 flex flex-col cursor-pointer',
                  isOpen
                    ? 'border-blush shadow-xl -translate-y-1'
                    : 'border-sand hover:border-blush hover:-translate-y-1 hover:shadow-xl',
                )}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-sand/70 bg-sand-light">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-blush z-10" />
                  <Image
                    src={t.image}
                    alt={t.imageAlt}
                    fill
                    sizes="(max-width: 768px) 95vw, (max-width: 1024px) 48vw, 32vw"
                    className={clsx(
                      'object-cover transition-transform duration-700 group-hover:scale-105',
                      t.imagePosition,
                    )}
                  />
                </div>

                <div className="p-7 flex flex-1 flex-col w-full">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-display text-xl text-charcoal">{t.name}</h3>
                    <ChevronDown
                      size={16}
                      aria-hidden
                      className={clsx(
                        'mt-1 text-warm-gray shrink-0 transition-transform duration-300',
                        isOpen && 'rotate-180 text-charcoal',
                      )}
                    />
                  </div>
                  <p className="text-sm text-warm-gray leading-relaxed">{t.description}</p>

                  <div
                    className={clsx(
                      'grid transition-all duration-300 ease-out w-full',
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 mt-4 pt-4 border-t border-sand/80'
                        : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-4 group-hover:pt-4 group-hover:border-t group-hover:border-sand/80',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs text-charcoal/80 leading-relaxed">{t.detail}</p>
                      <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-sage">
                        {t.meta}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}
