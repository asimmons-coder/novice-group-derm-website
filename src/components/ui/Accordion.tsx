'use client';

import { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FaqSchema } from '@/components/seo/FaqSchema';
import { clsx } from '@/lib/clsx';

export interface AccordionItem {
  question: string;
  answer: string;
}

// Every answer stays in the server HTML, collapsed with a grid-rows transition,
// so search engines can read all of them. Each list emits its own FAQ markup.
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-sand">
      <FaqSchema items={items} />
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : index)}
                className="w-full flex items-center justify-between gap-6 py-7 text-left group"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="font-display text-xl text-charcoal group-hover:text-sage-deep transition-colors">
                  {item.question}
                </span>
                <span className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal group-hover:border-sage-deep group-hover:text-sage-deep transition-colors">
                  {isOpen ? <Minus size={16} aria-hidden /> : <Plus size={16} aria-hidden />}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              className={clsx(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="pb-7 pr-12 text-warm-gray leading-relaxed max-w-2xl">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
