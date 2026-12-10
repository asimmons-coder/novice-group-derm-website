import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal } from '@/components/ui/Reveal';
import { Accordion } from '@/components/ui/Accordion';
import { LinkButton } from '@/components/ui/Button';
import { BookingCTA } from '@/components/home/BookingCTA';
import {
  ConditionsGrid,
  type InteractiveCardItem,
} from '@/components/services/ConditionsGrid';
import { images } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Surgical Dermatology',
  description:
    'Skin cancer surgery, Mohs coordination, mole removal, and dermatologic surgery in Bloomfield Hills, Michigan.',
  alternates: {
    canonical: '/services/surgical-dermatology',
  },
};

const procedures: InteractiveCardItem[] = [
  {
    name: 'Skin Cancer Surgery',
    procedureArt: 'skin-cancer',
    description:
      'Excision of basal cell, squamous cell, and melanoma in situ — performed in office with attention to cosmetic result.',
    detail:
      'Planned along natural skin tension lines under local anesthetic, with slides processed by a lab and interpreted by Dr. Fred or Dr. Taylor.',
    meta: 'In-office · Local anesthesia · Physician slide review',
  },
  {
    name: 'Mohs Surgery Coordination',
    procedureArt: 'mohs',
    description:
      'For complex skin cancers in cosmetically sensitive areas, we coordinate Mohs micrographic surgery with our trusted partners and reconstruct as needed.',
    detail:
      'We handle diagnosis, direct handoff to a fellowship-trained Mohs partner, and post-procedure healing and surveillance.',
    meta: 'Coordinated care · Cosmetically sensitive sites',
  },
  {
    name: 'Mole Removal',
    procedureArt: 'mole-removal',
    description:
      'Both medically necessary and cosmetic mole removal. Shave or excisional. Specimens are processed by a lab, then read by Dr. Fred or Dr. Taylor.',
    detail:
      'Technique is chosen based on depth and location to minimize scarring while ensuring complete histologic evaluation.',
    meta: '15–30 min · Local anesthesia · Drive home same day',
  },
  {
    name: 'Cyst & Lipoma Removal',
    procedureArt: 'cyst-lipoma',
    description:
      'In-office surgical removal of epidermal inclusion cysts, pilar cysts, and lipomas under local anesthetic.',
    detail:
      'Complete capsule removal helps prevent recurrence, closed with fine sutures for clean cosmetic healing.',
    meta: '30–45 min · Local anesthesia · Suture removal 7–14 days',
  },
  {
    name: 'Earlobe Repair',
    procedureArt: 'earlobe',
    description:
      'Surgical repair of split, torn, or stretched earlobes with attention to cosmetic outcome.',
    detail:
      'Performed comfortably in the office with layered micro-suturing so the contour heals smoothly; repiercing is typically possible after healing.',
    meta: '30–45 min · Local anesthesia · Minimal downtime',
  },
  {
    name: 'Nail Surgery',
    procedureArt: 'nail-surgery',
    description:
      'Surgical management of ingrown toenails, nail biopsies, and other nail unit conditions.',
    detail:
      'Targeted digital block anesthesia keeps the procedure comfortable, with clear at-home wound care instructions.',
    meta: 'In-office · Local block · Same-day ambulation',
  },
];

const faqs = [
  {
    question: 'Will I have a scar?',
    answer:
      'Any incision creates a scar, but we use careful planning, fine sutures, and tension-reducing techniques to make scars as inconspicuous as possible. Many patients are surprised at how subtle the result is once fully healed.',
  },
  {
    question: 'Is the procedure done in your office?',
    answer:
      'Yes — most surgical procedures are performed in our office under local anesthesia. You can usually drive home the same day.',
  },
  {
    question: 'When will I get my pathology results?',
    answer:
      'A lab processes the slides. Dr. Fred or Dr. Taylor reads them. We will call you with results and next steps. The doctor who performed your biopsy is often the one who reads it.',
  },
  {
    question: 'What is Mohs surgery and do you do it here?',
    answer:
      'Mohs micrographic surgery is a specialized technique for skin cancer in cosmetically sensitive areas (like the face). We coordinate Mohs procedures with trusted surgical partners and handle the diagnosis, planning, and any reconstruction or follow-up care.',
  },
];

export default function SurgicalPage() {
  return (
    <>
      <PageHero
        label="Surgical Dermatology"
        primary="Precise hands."
        accent="Cosmetic outcomes."
        description="When something needs to come off, the goal isn’t just removal — it’s removal with the smallest possible mark left behind. Decades of surgical experience focused on the aesthetic detail that matters."
        image={{
          src: images.services.surgical,
          alt: 'Drs. Fred and Karlee Novice at Novice Group Dermatology in Bloomfield Hills',
        }}
      />

      <ConditionsGrid
        label="Procedures"
        primary="What we do,"
        accent="how we do it."
        conditions={procedures}
      />

      <Section bg="sand-light" padding="lg" size="narrow">
        <Reveal className="text-center">
          <SectionLabel align="center" tone="gold">
            Skin Cancer Screening
          </SectionLabel>
          <SignatureHeadline
            primary="When in doubt,"
            accent="get it checked."
            align="center"
            size="md"
          />
          <p className="mt-8 text-lg text-warm-gray leading-relaxed max-w-2xl mx-auto">
            Skin cancer is the most common cancer in the United States, and the
            outcome is overwhelmingly determined by how early it&rsquo;s caught. A full
            body exam takes 15 minutes. If you haven&rsquo;t had one in the past year,
            now is the time.
          </p>
          <div className="mt-10">
            <LinkButton href="/contact" variant="primary" size="lg" withArrow>
              Schedule a Skin Check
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
