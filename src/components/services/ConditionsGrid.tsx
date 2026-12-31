'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { clsx } from '@/lib/clsx';
import {
  ConditionIcon,
  ProcedureIcon,
  type ConditionArtKey,
  type ProcedureArtKey,
} from './EditorialArtwork';

export interface InteractiveCardItem {
  name: string;
  description: string;
  /** Concise clinical note revealed on hover (desktop) or tap (mobile) */
  detail?: string;
  /** Optional quick tag shown in the revealed footer (e.g. "In-office") */
  meta?: string;
  conditionArt?: ConditionArtKey;
  procedureArt?: ProcedureArtKey;
}

export function ConditionsGrid({
  label,
  primary,
  accent,
  conditions,
}: {
  label: string;
  primary: string;
  accent: string;
  conditions: InteractiveCardItem[];
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <Section bg="cream" padding="xl">
      <Reveal className="text-center mb-14">
        <SectionLabel align="center">{label}</SectionLabel>
        <SignatureHeadline primary={primary} accent={accent} align="center" size="lg" />
        <p className="mt-4 text-sm text-warm-gray max-w-xl mx-auto">
          Hover or tap any item for a closer look at how we approach it in our office.
        </p>
      </Reveal>

      <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {conditions.map((c) => {
          const isOpen = expanded === c.name;
          return (
            <StaggerItem key={c.name}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpanded(isOpen ? null : c.name)}
                className={clsx(
                  'group w-full h-full text-left bg-warm-white border rounded-2xl p-7 transition-all duration-500 flex flex-col cursor-pointer',
                  isOpen
                    ? 'bg-sage-light/70 border-sage-deep shadow-lg -translate-y-1'
                    : 'border-sand hover:bg-sage-light/50 hover:border-sage-deep hover:-translate-y-1 hover:shadow-lg',
                )}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span
                    className={clsx(
                      'inline-flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500 shrink-0',
                      isOpen
                        ? 'bg-warm-white border-sage-deep text-charcoal scale-105'
                        : 'bg-cream border-sand text-sage-deep group-hover:bg-warm-white group-hover:border-sage-deep group-hover:text-charcoal group-hover:scale-105',
                    )}
                  >
                    {c.conditionArt ? (
                      <ConditionIcon type={c.conditionArt} />
                    ) : c.procedureArt ? (
                      <ProcedureIcon type={c.procedureArt} />
                    ) : null}
                  </span>

                  {c.detail && (
                    <span
                      aria-hidden
                      className={clsx(
                        'mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full text-warm-gray transition-transform duration-300',
                        isOpen && 'rotate-180 text-charcoal',
                      )}
                    >
                      <ChevronDown size={16} />
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg text-charcoal mb-2">{c.name}</h3>
                <p className="text-sm text-warm-gray leading-relaxed">{c.description}</p>

                {c.detail && (
                  <div
                    className={clsx(
                      'grid transition-all duration-300 ease-out',
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 mt-4 pt-4 border-t border-sand/80'
                        : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-4 group-hover:pt-4 group-hover:border-t group-hover:border-sand/80',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs text-charcoal/80 leading-relaxed">
                        {c.detail}
                      </p>
                      {c.meta && (
                        <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-sage-deep">
                          {c.meta}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </button>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}

export function ProcessSteps({
  steps,
}: {
  steps: Array<{ title: string; body: string }>;
}) {
  return (
    <Section bg="warm-white" padding="xl">
      <Reveal className="text-center mb-16">
        <SectionLabel align="center">What to Expect</SectionLabel>
        <SignatureHeadline
          primary="The process,"
          accent="step by step."
          align="center"
          size="lg"
        />
      </Reveal>

      <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {steps.map((step, i) => (
          <StaggerItem key={i}>
            <div className="text-center md:text-left">
              <div aria-hidden className="font-display text-7xl text-gold-deep leading-none mb-4 select-none">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="font-display text-2xl text-charcoal mb-4">{step.title}</h3>
              <p className="text-warm-gray leading-relaxed">{step.body}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
