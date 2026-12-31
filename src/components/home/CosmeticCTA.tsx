import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { ArrowLink, LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

const tags = ['Botox', 'Dysport', 'Fillers', 'Kybella', 'Microneedling', 'Peels', 'Lasers'];

export function CosmeticCTA() {
  return (
    <Section bg="gradient-cosmetic" padding="xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <SectionLabel>The Cosmetic Practice</SectionLabel>
          <SignatureHeadline
            primary="Subtle refinement."
            accent="Not reinvention."
            size="lg"
          />
          <p className="mt-8 text-lg text-charcoal/75 leading-relaxed max-w-xl">
            You should look like yourself, rested. A cosmetic visit starts with a
            conversation about what bothers you, then a plan built around your
            face and how it moves.
          </p>

          <ul className="mt-10 flex flex-wrap gap-3">
            {tags.map((tag) => (
              <li
                key={tag}
                className="px-5 py-2.5 bg-warm-white/60 backdrop-blur-sm border border-warm-white rounded-full text-xs font-semibold text-charcoal/80 hover:bg-warm-white hover:scale-105 transition-all cursor-default"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <LinkButton
              href="/services/cosmetic-aesthetics"
              variant="dark"
              size="lg"
              withArrow
            >
              Explore Cosmetic Care
            </LinkButton>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="bg-warm-white/40 backdrop-blur-sm border border-warm-white/60 rounded-3xl p-10 md:p-14">
            <SectionLabel>Dr. Fred M. Novice</SectionLabel>
            <p className="font-accent text-xl md:text-2xl text-charcoal/85 leading-relaxed mb-8">
              More than 30 years of experience with Botox and filler injections,
              and a teacher of advanced injection techniques to other physicians.
            </p>
            <ArrowLink href="/providers/fred-novice">About Dr. Fred</ArrowLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
