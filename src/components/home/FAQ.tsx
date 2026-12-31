import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal } from '@/components/ui/Reveal';
import { FaqSchema } from '@/components/seo/FaqSchema';
import { faqs } from '@/lib/site';

export function FAQ() {
  return (
    <Section bg="cream" padding="lg" size="narrow">
      <FaqSchema items={faqs.map(({ q, a }) => ({ question: q, answer: a }))} />
      <Reveal className="text-center max-w-2xl mx-auto mb-14">
        <SectionLabel align="center">Common Questions</SectionLabel>
        <SignatureHeadline
          as="h2"
          primary="Answers, before"
          accent="you call."
          align="center"
          size="lg"
        />
      </Reveal>
      <Reveal className="divide-y divide-sand border-t border-sand">
        {faqs.map((f) => (
          <details key={f.q} className="group py-6">
            <summary className="flex items-start justify-between gap-6 cursor-pointer list-none font-display text-lg md:text-xl text-charcoal">
              <span>{f.q}</span>
              <span
                aria-hidden
                className="mt-1 text-2xl leading-none text-sage-deep transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 text-warm-gray leading-relaxed">{f.a}</p>
          </details>
        ))}
      </Reveal>
    </Section>
  );
}
