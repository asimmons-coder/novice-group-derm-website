import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal } from '@/components/ui/Reveal';
import { Accordion } from '@/components/ui/Accordion';
import { LinkButton } from '@/components/ui/Button';
import { BookingCTA } from '@/components/home/BookingCTA';
import {
  CosmeticTreatmentsGrid,
  type CosmeticTreatmentItem,
} from '@/components/services/CosmeticTreatmentsGrid';
import { DoctorTrio } from '@/components/services/DoctorTrio';
import { images } from '@/lib/images';

export const metadata = pageMetadata({
  title: 'Cosmetic Dermatology in Bloomfield Hills, MI',
  description:
    'Botox, Dysport, fillers, Kybella, microneedling, lasers, and chemical peels from board-certified dermatologists in Bloomfield Hills, Michigan.',
  path: '/services/cosmetic-aesthetics',
});

const treatments: CosmeticTreatmentItem[] = [
  {
    name: 'Botox & Dysport',
    image: images.cosmetic.botox,
    imageAlt: 'Woman in a cream sweater laughing beside a window',
    imagePosition: 'object-[50%_48%]',
    description:
      'Injections that relax specific muscles to soften expression lines, including the chin, neck, and masseter. Also used for underarm sweating.',
    detail:
      'Planned around how your face moves. Your provider will explain what to expect and when.',
    meta: 'Injections · Repeated to maintain the result',
  },
  {
    name: 'Dermal Fillers',
    image: images.cosmetic.fillers,
    imageAlt: 'Woman with curly dark hair, seen in profile',
    imagePosition: 'object-[50%_48%]',
    description:
      'Juvederm and Restylane products for the face, including speciality sites such as scars, temples, and hands.',
    detail:
      'The product and amount depend on the area and what you want to change.',
    meta: 'Injections · Results vary by product and area',
  },
  {
    name: 'Kybella',
    image: images.cosmetic.kybella,
    imageAlt: 'Hand resting gently along the jawline and submental profile in natural window light',
    imagePosition: 'object-[center_28%]',
    description:
      'Injections that reduce fullness under the chin without surgery.',
    detail:
      'Deoxycholic acid is injected under the chin over a series of spaced visits.',
    meta: 'Injections · Usually a series of visits',
  },
  {
    name: 'Microneedling',
    image: images.cosmetic.microneedling,
    imageAlt: 'Clear serum droplets on alabaster stone beside an amber glass dropper bottle',
    description:
      'Fine needles make tiny channels in the skin to improve texture and the look of scars.',
    detail:
      'It can be done with or without platelet-rich plasma prepared from your own blood.',
    meta: 'With or without PRP · Often a series',
  },
  {
    name: 'Chemical Peels',
    image: images.cosmetic.peels,
    imageAlt: 'Soft fan brush resting in a glass dish of clear liquid',
    imagePosition: 'object-center',
    description:
      'Peels chosen for your skin type and your goals for tone and texture.',
    detail:
      'Strength and formulation are matched to your skin type and pigment goals, from lighter to deeper peels.',
    meta: 'Strength chosen for your skin',
  },
  {
    name: 'Laser & Light',
    image: images.cosmetic.laser,
    imageAlt: 'White treatment handpiece resting against skin',
    imagePosition: 'object-[50%_49%]',
    description:
      'Light and laser treatment for pigment, redness, scars, and unwanted hair.',
    detail:
      'Options include IPL, a nonablative 1540 nm fractional laser, and laser hair removal.',
    meta: 'IPL · 1540 nm fractional laser · Hair removal',
  },
];

const faqs = [
  {
    question: 'Will I look natural?',
    answer:
      'That is the goal. Tell us what you want to keep as well as what you want to change, and we will plan around how your face moves.',
  },
  {
    question: 'Is there downtime?',
    answer:
      'It depends on the treatment. Injections usually involve less recovery than peels, lasers, or microneedling. We will go over what to expect for your treatment before you decide.',
  },
  {
    question: 'How much does Botox cost?',
    answer:
      'Ask for current pricing when you call. We will go over the cost of your plan before any treatment. Elective cosmetic procedures are paid at the time of service.',
  },
  {
    question: 'How long do fillers last?',
    answer:
      'It depends on the product and the area treated. We will tell you what to expect for the product we recommend.',
  },
  {
    question: 'Do you offer consultations?',
    answer:
      'Yes. Cosmetic consultations are available with our team to discuss your goals, walk through options, and create a tailored plan. You can decide about treatment afterward.',
  },
];

export default function CosmeticPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }, { name: 'Cosmetic & Aesthetics', path: '/services/cosmetic-aesthetics' }]}
        label="Cosmetic & Aesthetics"
        primary="Subtle refinement."
        accent="Not reinvention."
        description="Injections, lasers, peels, and skin treatments planned by board-certified dermatologists. Dr. Fred Novice has more than 30 years of Botox and filler experience."
        bg="gradient-cosmetic"
        below={<DoctorTrio />}
      />

      <CosmeticTreatmentsGrid treatments={treatments} />

      {/* Experience */}
      <Section bg="deep-brown" padding="xl">
        <Reveal className="max-w-3xl">
          <SectionLabel tone="gold">A Note on Experience</SectionLabel>
          <SignatureHeadline
            primary="Three decades of"
            accent="injection artistry."
            size="lg"
            className="[&_*]:text-warm-white"
          />
          <div className="mt-8 space-y-5 text-cream/80 text-lg leading-relaxed">
            <p>
              Dr. Fred Novice has more than 30 years of experience with Botox and
              filler injections and has trained many colleagues in advanced
              injection techniques.
            </p>
            <p>
              Dr. Karlee and Dr. Taylor are also trained in neuromodulators,
              fillers, Kybella, and lasers, so you can choose the provider who
              suits you.
            </p>
          </div>
          <div className="mt-10">
            <LinkButton href="/contact" variant="white" size="lg" withArrow>
              Book a Cosmetic Consultation
            </LinkButton>
          </div>
        </Reveal>
      </Section>

      <Section bg="cream" padding="xl" size="narrow">
        <Reveal className="text-center mb-12">
          <SectionLabel align="center">Frequently Asked</SectionLabel>
          <SignatureHeadline
            primary="The questions"
            accent="patients ask."
            align="center"
            size="md"
          />
        </Reveal>
        <Accordion items={faqs} />
      </Section>

      <BookingCTA />
    </>
  );
}
