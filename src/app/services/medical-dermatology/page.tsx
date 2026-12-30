import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal } from '@/components/ui/Reveal';
import { Accordion } from '@/components/ui/Accordion';
import {
  ConditionsGrid,
  ProcessSteps,
  type InteractiveCardItem,
} from '@/components/services/ConditionsGrid';
import { BookingCTA } from '@/components/home/BookingCTA';
import { site } from '@/lib/site';
import { images } from '@/lib/images';

export const metadata = pageMetadata({
  title: 'Medical Dermatology in Bloomfield Hills, MI',
  description:
    'Care for acne, eczema, psoriasis, rosacea, hair and nail conditions, and skin cancer checks for adults and children in Bloomfield Hills, Michigan.',
  path: '/services/medical-dermatology',
});

const conditions: InteractiveCardItem[] = [
  {
    name: 'Acne',
    conditionArt: 'acne',
    description: 'Treatment for teens and adults, from prescription creams to oral medicine and in-office procedures.',
    detail: 'We match therapy to acne type (hormonal, cystic, comedonal) and build a sustainable routine to prevent scarring.',
    meta: 'Teens & adults · Prescription + scar prevention',
  },
  {
    name: 'Eczema & Atopic Dermatitis',
    conditionArt: 'eczema',
    description: 'From mild flares to severe disease that needs prescription treatment.',
    detail: 'Daily skin care comes first, with prescription treatment added when flares disrupt daily life.',
    meta: 'All ages',
  },
  {
    name: 'Psoriasis',
    conditionArt: 'psoriasis',
    description: 'Diagnosis and long-term management of plaque, guttate, and inverse psoriasis.',
    detail: 'We also ask about nail changes and joint pain, which can come with psoriasis.',
    meta: 'Skin, scalp, and nails',
  },
  {
    name: 'Rosacea',
    conditionArt: 'rosacea',
    description: 'Calming flares, addressing visible vessels, and protecting sensitive skin long-term.',
    detail: 'Combines trigger guidance, prescription topicals, and light-based options for visible vessels.',
    meta: 'Redness · Flushing · Sensitive skin',
  },
  {
    name: 'Skin Cancer Screening',
    conditionArt: 'screening',
    description: 'Full-body skin exams, with a biopsy when a spot needs one.',
    detail: 'Biopsy slides are processed by a lab and read by Dr. Fred or Dr. Taylor.',
    meta: 'Skin cancer surveillance',
  },
  {
    name: 'Mole Evaluation',
    conditionArt: 'moles',
    description: 'Evaluation of new, changing, or unusual moles.',
    detail: 'If a spot is changing, bleeding, or not healing, tell us when you call.',
    meta: 'New and changing spots',
  },
  {
    name: 'Hair Loss & Alopecia',
    conditionArt: 'hair',
    description: 'Workup and treatment for androgenetic, alopecia areata, and scarring forms.',
    detail: 'Diagnostic scalp exam and targeted labs when warranted, followed by evidence-based medical and procedural plans.',
    meta: 'Diagnosis-first · Medical + procedural options',
  },
  {
    name: 'Nail Conditions',
    conditionArt: 'nails',
    description: 'Fungal infections, psoriasis, ingrown nails, and trauma-related changes.',
    detail: 'Accurate diagnosis (including nail clippings or biopsy when needed) before committing to months of treatment.',
    meta: 'Diagnostic confirmation · Medical & surgical',
  },
  {
    name: 'Hyperhidrosis',
    conditionArt: 'hyperhidrosis',
    description: 'Treatment for excessive sweating, including injections for the underarms.',
    detail: 'Options to discuss when over-the-counter antiperspirants fall short.',
    meta: 'Prescription · In-office Botox',
  },
  {
    name: 'Pediatric Dermatology',
    conditionArt: 'pediatric',
    description: 'Gentle, evidence-based care for infants, kids, and teens.',
    detail: 'Visits for birthmarks, eczema, rashes, warts, and teen acne.',
    meta: 'Infants, children & teens',
  },
  {
    name: 'Warts & Molluscum',
    conditionArt: 'warts',
    description: 'In-office treatment for warts and molluscum.',
    detail: 'Options depend on age, location, and how many there are.',
    meta: 'Children and adults',
  },
  {
    name: 'Contact Dermatitis',
    conditionArt: 'contact',
    description: 'Finding the allergic or irritant trigger behind a rash.',
    detail: 'We review skincare, fragrance, metals, and work exposures with you.',
    meta: 'Trigger identification',
  },
];

const faqs = [
  {
    question: 'Do I need a referral?',
    answer:
      'Our office does not require one, but some insurance plans do. Check with your plan before your visit.',
  },
  {
    question: 'What insurance do you accept?',
    answer:
      site.insuranceStatement,
  },
  {
    question: 'Will I see a doctor or a nurse practitioner?',
    answer:
      'You can ask for one of our three board-certified dermatologists or our board-certified nurse practitioner when you book.',
  },
  {
    question: 'What should I do about a suspicious mole?',
    answer:
      `Call ${site.phone} and tell us the spot is new, changing, bleeding, or not healing, so we can schedule you appropriately.`,
  },
];

export default function MedicalDermatologyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }, { name: 'Medical Dermatology', path: '/services/medical-dermatology' }]}
        label="Medical Dermatology"
        primary="The clinical foundation"
        accent="of healthy skin."
        description="From a kid&rsquo;s first acne flare to an adult&rsquo;s annual skin cancer screening, medical dermatology is the heart of the practice. You can see one of three board-certified dermatologists or our nurse practitioner."
        image={{
          src: images.services.medical,
          alt: 'Drs. Fred and Karlee Novice reviewing a chart on a tablet',
        }}
      />

      <ConditionsGrid
        label="Conditions We Treat"
        primary="A broad scope,"
        accent="treated with depth."
        conditions={conditions}
      />

      <ProcessSteps
        steps={[
          {
            title: 'Listen',
            body: 'Every visit starts with a conversation. What changed, what hurts, and what worries you.',
          },
          {
            title: 'Diagnose',
            body: 'A careful exam, and a biopsy in the office if it is warranted. A lab processes the slides, and Dr. Fred or Dr. Taylor reads them.',
          },
          {
            title: 'Treat',
            body: 'A clear plan, with options. We will explain what to expect, what to watch for, and when to come back.',
          },
        ]}
      />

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
