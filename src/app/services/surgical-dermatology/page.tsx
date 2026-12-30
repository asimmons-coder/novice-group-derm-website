import { pageMetadata } from '@/lib/seo';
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

export const metadata = pageMetadata({
  title: 'Skin Surgery in Bloomfield Hills, MI',
  description:
    'Skin cancer removal, mole and cyst removal, ear lobe repair, nail biopsies, and Mohs coordination at Novice Group Dermatology in Bloomfield Hills, Michigan.',
  path: '/services/surgical-dermatology',
});

const procedures: InteractiveCardItem[] = [
  {
    name: 'Skin Cancer Surgery',
    procedureArt: 'skin-cancer',
    description:
      'Excision of basal cell, squamous cell, and melanoma in situ, performed in the office with attention to the cosmetic result.',
    detail:
      'Planned along natural skin tension lines under local anesthetic, with slides processed by a lab and interpreted by Dr. Fred or Dr. Taylor.',
    meta: 'In-office · Local anesthesia · Physician slide review',
  },
  {
    name: 'Mohs Surgery Coordination',
    procedureArt: 'mohs',
    description:
      'For complex skin cancers in cosmetically sensitive areas, we coordinate Mohs micrographic surgery with an outside surgeon.',
    detail:
      'We make the diagnosis, arrange the referral, and continue your skin checks afterward.',
    meta: 'Coordinated care · Cosmetically sensitive sites',
  },
  {
    name: 'Mole Removal',
    procedureArt: 'mole-removal',
    description:
      'Both medically necessary and cosmetic mole removal. Shave or excisional. Specimens are processed by a lab, then read by Dr. Fred or Dr. Taylor.',
    detail:
      'Technique is chosen based on depth and location to minimize scarring while ensuring complete histologic evaluation.',
    meta: 'In-office · Local anesthesia',
  },
  {
    name: 'Cyst & Lipoma Removal',
    procedureArt: 'cyst-lipoma',
    description:
      'In-office surgical removal of epidermal inclusion cysts, pilar cysts, and lipomas under local anesthetic.',
    detail:
      'Removing the whole cyst wall lowers the chance that it comes back.',
    meta: 'In-office · Local anesthesia',
  },
  {
    name: 'Earlobe Repair',
    procedureArt: 'earlobe',
    description:
      'Surgical repair of split, torn, or stretched earlobes with attention to cosmetic outcome.',
    detail:
      'The edges are repaired with fine sutures; ask us when it is safe to pierce again.',
    meta: 'In-office · Local anesthesia',
  },
  {
    name: 'Nail Surgery',
    procedureArt: 'nail-surgery',
    description:
      'Nail biopsies and other nail procedures.',
    detail:
      'The finger or toe is numbed first, and you go home with wound care instructions.',
    meta: 'In-office · Local anesthesia',
  },
];

const faqs = [
  {
    question: 'Will I have a scar?',
    answer:
      'Any incision creates a scar, but we use careful planning, fine sutures, and tension-reducing techniques to make scars as inconspicuous as possible.',
  },
  {
    question: 'Is the procedure done in your office?',
    answer:
      'Most are, under local anesthesia. We will tell you beforehand whether you need someone to drive you.',
  },
  {
    question: 'When will I get my pathology results?',
    answer:
      'A lab processes the slides. Dr. Fred or Dr. Taylor reads them. We will call you with results and next steps.',
  },
  {
    question: 'What is Mohs surgery and do you do it here?',
    answer:
      'Mohs micrographic surgery is a specialized technique for skin cancer in cosmetically sensitive areas (like the face). We do not perform Mohs surgery here. We make the diagnosis, coordinate the procedure with an outside surgeon, and see you for follow-up.',
  },
];

export default function SurgicalPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }, { name: 'Surgical Dermatology', path: '/services/surgical-dermatology' }]}
        label="Surgical Dermatology"
        primary="Precise hands."
        accent="Cosmetic outcomes."
        description="When something needs to come off, we plan for the diagnosis and for how the skin will heal. Most procedures are done in our office under local anesthesia."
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
          <SectionLabel align="center" tone="gold-deep">
            Skin Cancer Screening
          </SectionLabel>
          <SignatureHeadline
            primary="When in doubt,"
            accent="get it checked."
            align="center"
            size="md"
          />
          <p className="mt-8 text-lg text-warm-gray leading-relaxed max-w-2xl mx-auto">
            Skin cancer is the most common cancer in the United States. If a spot
            is new, changing, bleeding, or not healing, have it examined. Ask us
            how often you should have a full-body skin exam.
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
