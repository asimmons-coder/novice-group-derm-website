import type { Metadata } from 'next';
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
import { images } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Medical Dermatology',
  description:
    'Acne, eczema, psoriasis, rosacea, skin cancer screening, and more. Comprehensive medical dermatology in Bloomfield Hills, Michigan.',
  alternates: {
    canonical: '/services/medical-dermatology',
  },
};

const conditions: InteractiveCardItem[] = [
  {
    name: 'Acne',
    conditionArt: 'acne',
    description: 'Personalized treatment for teens and adults — topical, oral, and procedural options.',
    detail: 'We match therapy to acne type (hormonal, cystic, comedonal) and build a sustainable routine to prevent scarring.',
    meta: 'Teens & adults · Prescription + scar prevention',
  },
  {
    name: 'Eczema & Atopic Dermatitis',
    conditionArt: 'eczema',
    description: 'From mild flares to severe disease, including the latest biologics.',
    detail: 'Barrier restoration paired with targeted non-steroidal topicals or systemic biologics when flares disrupt daily life.',
    meta: 'All ages · Barrier care + biologics',
  },
  {
    name: 'Psoriasis',
    conditionArt: 'psoriasis',
    description: 'Topical, light therapy, oral, and biologic management for plaque, guttate, and inverse forms.',
    detail: 'Long-term skin clearance plans that also screen for nail and joint involvement.',
    meta: 'Topical · Targeted systemic · Biologics',
  },
  {
    name: 'Rosacea',
    conditionArt: 'rosacea',
    description: 'Calming flares, addressing visible vessels, and protecting sensitive skin long-term.',
    detail: 'Combines trigger guidance, prescription topicals, and light-based vascular options for lasting calm.',
    meta: 'Redness · Flushing · Sensitive skin',
  },
  {
    name: 'Skin Cancer Screening',
    conditionArt: 'screening',
    description: 'Full-body exams with dermoscopy and same-day biopsies when needed.',
    detail: 'A thorough head-to-toe check takes about 15 minutes; any biopsy slides are interpreted by Dr. Fred or Dr. Taylor.',
    meta: 'Annual exam · 15 min · Dermoscopy',
  },
  {
    name: 'Mole Evaluation',
    conditionArt: 'moles',
    description: 'Photographic monitoring of atypical nevi and routine surveillance.',
    detail: 'Suspicious or changing spots are prioritized so you get clear answers quickly.',
    meta: 'Priority scheduling for changing spots',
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
    description: 'Topicals, oral medications, and Botox injections for excessive sweating.',
    detail: 'Discreet, effective relief for underarms, palms, or soles when over-the-counter antiperspirants fall short.',
    meta: 'Prescription · In-office Botox',
  },
  {
    name: 'Pediatric Dermatology',
    conditionArt: 'pediatric',
    description: 'Gentle, evidence-based care for infants, kids, and teens.',
    detail: 'Unhurried visits tailored for young patients — birthmarks, eczema, rashes, warts, and teen acne.',
    meta: 'Infants, children & teens',
  },
  {
    name: 'Warts & Molluscum',
    conditionArt: 'warts',
    description: 'In-office cryotherapy, immunotherapy, and other targeted treatments.',
    detail: 'Kid-friendly, stepwise clearance options chosen for comfort and minimal disruption.',
    meta: 'In-office · Kid-friendly options',
  },
  {
    name: 'Contact Dermatitis',
    conditionArt: 'contact',
    description: 'Patch testing and identification of allergic and irritant triggers.',
    detail: 'Pinpoints hidden everyday allergens in skincare, fragrances, and metals so rashes stop coming back.',
    meta: 'Trigger identification · Patch testing',
  },
];

const faqs = [
  {
    question: 'Do I need a referral?',
    answer:
      'No referral is required. We accept most major insurance plans and welcome new patients of all ages.',
  },
  {
    question: 'How long is a typical visit?',
    answer:
      'New patient visits are typically 30 to 45 minutes to ensure we have time to listen, examine, and explain. Follow-ups are usually 15 to 30 minutes.',
  },
  {
    question: 'What insurance do you accept?',
    answer:
      'We accept Aetna, Humana, United Healthcare, Blue Cross Blue Shield, Cigna, Medicare, Medicaid, Priority Health, Meridian, Molina, HAP, and McLaren Health Plan. Call us if you do not see yours and we will verify.',
  },
  {
    question: 'Will I see a doctor or a midlevel?',
    answer:
      'You will be seen by one of our board-certified dermatologists or our experienced nurse practitioner — your choice. We do not rotate patients through providers visit-to-visit.',
  },
  {
    question: 'How quickly can I be seen for a suspicious mole?',
    answer:
      'Suspicious lesions are prioritized. If you call about something concerning, we will work to get you in within a few days.',
  },
];

export default function MedicalDermatologyPage() {
  return (
    <>
      <PageHero
        label="Medical Dermatology"
        primary="The clinical foundation"
        accent="of healthy skin."
        description="From a kid&rsquo;s first acne flare to an adult&rsquo;s annual skin cancer screening, the medical side of dermatology is the heart of the practice. Three board-certified dermatologists and a nurse practitioner — listening carefully, diagnosing precisely, treating thoughtfully."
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
            body: 'Every visit starts with a conversation. What changed, what hurts, what worries you. We take our time because we have the time.',
          },
          {
            title: 'Diagnose',
            body: 'A careful exam, dermoscopy when needed, and a biopsy in the office if it is warranted. A lab processes the slides. The same doctor reads them under the microscope.',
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
