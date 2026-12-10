import type { Metadata } from 'next';
import Image from 'next/image';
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
import { images } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Cosmetic & Aesthetics',
  description:
    'Botox, fillers, microneedling, lasers, and chemical peels in Bloomfield Hills. Three decades of injection artistry from Dr. Fred Novice.',
  alternates: {
    canonical: '/services/cosmetic-aesthetics',
  },
};

const treatments: CosmeticTreatmentItem[] = [
  {
    name: 'Botox & Dysport',
    image: images.cosmetic.botox,
    imageAlt: 'Close-up of forehead and brow with clinician fingertips at the temple in warm natural light',
    imagePosition: 'object-[center_45%]',
    description:
      'Precision neuromodulators for fine lines, brow lift, masseter shaping, and hyperhidrosis. Subtle, expressive, never frozen.',
    detail:
      'Planned around your natural facial movement so you look rested rather than overdone. Full effect develops over 1 to 2 weeks.',
    meta: '15–20 min · Minimal downtime · Every 3–4 months',
  },
  {
    name: 'Dermal Fillers',
    image: images.cosmetic.fillers,
    imageAlt: 'Natural profile of cheek, lips, and lower face in warm daylight',
    imagePosition: 'object-[center_32%]',
    description:
      'Juvederm and Restylane lines for lips, cheeks, jawline, temples, and hands. Restoring volume with the eye of an artist.',
    detail:
      'Selected by tissue depth and elasticity to restore balanced contours without heaviness. Results are visible immediately.',
    meta: '30–45 min · Mild swelling 1–3 days · Lasts 9–24 months',
  },
  {
    name: 'Kybella',
    image: images.cosmetic.kybella,
    imageAlt: 'Hand resting gently along the jawline and submental profile in natural window light',
    imagePosition: 'object-[center_28%]',
    description:
      'Non-surgical reduction of submental fullness. A few sessions, lasting results — no surgery required.',
    detail:
      'Targeted deoxycholic acid injections gradually refine the profile beneath the chin over a series of spaced visits.',
    meta: '20–30 min · Temporary swelling · Series of 2–4 visits',
  },
  {
    name: 'Microneedling with PRP',
    image: images.cosmetic.microneedling,
    imageAlt: 'Clear serum droplets on alabaster stone beside an amber glass dropper bottle',
    description:
      'Stimulates collagen and elastin for firmer texture, reduced scarring, and an unmistakable glow.',
    detail:
      'Controlled micro-channels paired with your own platelet-rich plasma accelerate renewal for acne scars, pores, and fine lines.',
    meta: '45–60 min · 1–3 days redness · Series of 3 visits',
  },
  {
    name: 'Chemical Peels',
    image: images.cosmetic.peels,
    imageAlt: 'Clinician applying a translucent chemical peel with a soft fan brush',
    imagePosition: 'object-[center_25%]',
    description:
      'Medical-grade peels customized to your skin: brighter tone, smoother surface, refined pores.',
    detail:
      'Strength and formulation are matched to your skin type and pigment goals, from gentle brightening to deeper resurfacing.',
    meta: '20–30 min · Light flaking 2–5 days · Seasonal or series',
  },
  {
    name: 'Laser & Light',
    image: images.cosmetic.laser,
    imageAlt: 'Glass prism refracting warm sunlight rays across a textured plaster wall',
    description:
      'Pigmentation, redness, scars, sun damage. Targeted laser and light therapies tuned to your skin.',
    detail:
      'Physician-selected wavelengths address sun spots, broken capillaries, and uneven texture while protecting surrounding skin.',
    meta: '30–45 min · Minimal to 3 days downtime · Customized plan',
  },
];

const faqs = [
  {
    question: 'Will I look natural?',
    answer:
      'That is the entire philosophy of the practice. With more than 30 years of injection experience, Dr. Fred Novice approaches each face individually — symmetry, movement, and expression are preserved. Our goal is for friends to say you look rested, not "done."',
  },
  {
    question: 'Is there downtime?',
    answer:
      'Botox and most filler appointments have minimal downtime — many patients return to work the same day. Lasers, peels, and microneedling have varying recovery from a few days of redness to a week of peeling, depending on intensity.',
  },
  {
    question: 'How much does Botox cost?',
    answer:
      'Botox is priced per unit. We will discuss the right number of units for your goals during a consultation and quote you transparently before any treatment.',
  },
  {
    question: 'How long do fillers last?',
    answer:
      'Filler longevity depends on the product and the area — typically 9 to 24 months. We will recommend the right product and discuss what to expect for your specific treatment.',
  },
  {
    question: 'Do you offer consultations?',
    answer:
      'Yes. Cosmetic consultations are available with our team to discuss your goals, walk through options, and create a tailored plan. There is no obligation to treat at the consultation.',
  },
];

export default function CosmeticPage() {
  return (
    <>
      <PageHero
        label="Cosmetic & Aesthetics"
        primary="Subtle refinement."
        accent="Not reinvention."
        description="Cosmetic dermatology done right is invisible — symmetrical, not stretched. With more than 30 years of injection experience, Dr. Fred Novice has trained colleagues across the world in the techniques that make natural results possible."
        bg="gradient-cosmetic"
        image={{
          src: '/images/cosmetic/hero.jpg',
          alt: 'Woman with natural, rested skin in warm morning light',
          objectPosition: 'object-[76%_22%]',
        }}
      />

      <CosmeticTreatmentsGrid treatments={treatments} />

      {/* Dr. Fred feature */}
      <Section bg="deep-brown" padding="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl max-w-md mx-auto">
              <Image
                src={images.providers.fred}
                alt="Dr. Fred Novice"
                fill
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <SectionLabel tone="gold">A Note on Experience</SectionLabel>
            <SignatureHeadline
              primary="Three decades of"
              accent="injection artistry."
              size="lg"
              className="[&_*]:text-warm-white"
            />
            <div className="mt-8 space-y-5 text-cream/80 text-lg leading-relaxed">
              <p>
                Dr. Fred Novice has been performing Botox and filler treatments since
                long before they became commonplace. He has trained colleagues from
                around the world in advanced injection techniques and is regarded as
                one of the most experienced cosmetic injectors in private practice.
              </p>
              <p>
                Experience matters more in injectables than almost any other field.
                Each face is different. Each muscle pattern, each fat pad, each
                vessel runs in slightly different places. After thirty years and
                tens of thousands of treatments, the difference shows.
              </p>
            </div>
            <div className="mt-10">
              <LinkButton href="/contact" variant="white" size="lg" withArrow>
                Book a Cosmetic Consultation
              </LinkButton>
            </div>
          </Reveal>
        </div>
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
