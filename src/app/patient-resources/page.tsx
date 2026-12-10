import type { Metadata } from 'next';
import {
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  FileDown,
  FileText,
  ListChecks,
  Pill,
  Shield,
} from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal } from '@/components/ui/Reveal';
import { Accordion } from '@/components/ui/Accordion';
import { LinkButton } from '@/components/ui/Button';
import { BookingCTA } from '@/components/home/BookingCTA';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Patient Resources',
  description:
    'New patient forms, accepted insurance, and what to expect at your first visit to Novice Group Dermatology in Bloomfield Hills, Michigan.',
  alternates: {
    canonical: '/patient-resources',
  },
};


const firstVisitItems = [
  'Photo ID and insurance card',
  'List of current medications and dosages',
  'Records or photos of previous skin conditions, if relevant',
  'A list of any specific concerns or questions',
  'For minors: a parent or legal guardian',
];

const faqs = [
  {
    question: 'How do I become a new patient?',
    answer:
      'Call us at (248) 826-2536 or send a message from the contact page. We accept new patients of all ages, and most appointments can be scheduled within a few weeks.',
  },
  {
    question: 'Will the same doctor see me each visit?',
    answer:
      'Yes. We do not rotate patients through providers. You can request the dermatologist you have seen before, and we will do our best to keep you with the same provider for continuity of care.',
  },
  {
    question: 'What if I need to cancel or reschedule?',
    answer:
      'We ask for at least 24 hours notice if possible, so we can offer your appointment to another patient. Call us anytime during office hours.',
  },
  {
    question: 'Do you offer telemedicine?',
    answer:
      'For certain established patients and conditions, virtual follow-ups are available. New patients should be seen in person for an initial visit and full skin examination.',
  },
  {
    question: 'How are biopsy results communicated?',
    answer:
      'A lab processes the slides, then Dr. Fred or Dr. Taylor reads them. We will reach out by phone with results and next steps. We do not have a patient portal.',
  },
];

export default function PatientResourcesPage() {
  return (
    <>
      <PageHero
        label="Patient Resources"
        primary="Everything you need"
        accent="before your first visit."
        description="Forms, insurance, FAQs, and what to expect. If you can&rsquo;t find what you&rsquo;re looking for, give us a call — we&rsquo;re happy to help."
      />

      {/* Insurance */}
      <Section bg="cream" padding="lg" id="insurance">
        <Reveal>
          <div className="flex items-start gap-4 mb-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sage-light text-sage shrink-0">
              <Shield size={20} />
            </div>
            <div>
              <SectionLabel>Insurance</SectionLabel>
              <SignatureHeadline
                primary="These plans accepted,"
                accent="including Medicaid."
                size="md"
              />
            </div>
          </div>
          <p className="text-warm-gray text-lg max-w-3xl mb-10">
            We accept most major commercial insurers, Medicare, and Medicaid. If
            your plan isn&rsquo;t listed below, give us a call and we&rsquo;ll verify
            coverage for you before your visit.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl">
            {site.insurance.map((plan) => (
              <div
                key={plan}
                className="flex items-center gap-2 bg-warm-white border border-sand rounded-xl px-4 py-3"
              >
                <CheckCircle2 size={14} className="text-sage shrink-0" />
                <span className="text-sm text-charcoal">{plan}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Forms & Online Bill Pay */}
      <Section bg="warm-white" padding="lg" id="forms">
        <Reveal>
          <div className="flex items-start gap-4 mb-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-light text-gold shrink-0">
              <FileDown size={20} />
            </div>
            <div>
              <SectionLabel>Forms &amp; Billing</SectionLabel>
              <SignatureHeadline
                primary="Save time"
                accent="before your visit."
                size="md"
              />
            </div>
          </div>
          <p className="text-warm-gray text-lg max-w-3xl mb-10">
            Download and complete your new patient packet ahead of time, or
            arrive 15 minutes early to fill it out in the office.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            <div className="bg-cream border border-sand rounded-2xl p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sage mb-2">
                  <FileDown size={14} />
                  PDF Packet
                </div>
                <h3 className="font-display text-xl text-charcoal">
                  New Patient Forms (2026)
                </h3>
                <p className="text-sm text-warm-gray mt-2 leading-relaxed">
                  Print and complete before your appointment, or bring it with
                  you at check-in. Need a copy sent to you? Call{' '}
                  <a
                    href={site.phoneHref}
                    className="text-sage hover:text-charcoal transition-colors font-semibold"
                  >
                    {site.phone}
                  </a>
                  .
                </p>
              </div>
              <div>
                <a
                  href="/forms/PatientForms_NoviceGroup_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-charcoal text-warm-white px-5 py-2.5 text-xs font-semibold uppercase tracking-widest hover:bg-deep-brown transition-colors"
                >
                  Download Patient Forms
                  <FileDown size={14} />
                </a>
              </div>
            </div>

            <div
              id="pay-online"
              className="bg-cream border border-sand rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sage mb-2">
                  <CreditCard size={14} />
                  Secure Billing
                </div>
                <h3 className="font-display text-xl text-charcoal">
                  Pay Your Bill Online
                </h3>
                <p className="text-sm text-warm-gray mt-2 leading-relaxed">
                  Make a secure online payment toward your account balance
                  through our ModMed EMA payment portal.
                </p>
              </div>
              <div>
                <a
                  href={site.payOnline}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal text-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-widest hover:bg-charcoal hover:text-warm-white transition-colors"
                >
                  Pay Online
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Practice Policies (carried over from legacy Visit Us page) */}
      <Section bg="cream" padding="lg" id="policies">
        <Reveal>
          <div className="flex items-start gap-4 mb-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sage-light text-sage shrink-0">
              <FileText size={20} />
            </div>
            <div>
              <SectionLabel>Practice Policies</SectionLabel>
              <SignatureHeadline
                primary="Refills, payment,"
                accent="and office protocol."
                size="md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            <div className="bg-warm-white border border-sand rounded-2xl p-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sage mb-3">
                <Pill size={14} />
                Prescription Refills
              </div>
              <p className="text-sm text-charcoal/80 leading-relaxed">
                Prescription refills are handled during office hours (
                {site.hours}) when we have full access to your medical records.
                Refills are not routinely filled on holidays, weekends, or if
                you have not been seen for many months.
              </p>
            </div>

            <div className="bg-warm-white border border-sand rounded-2xl p-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sage mb-3">
                <CreditCard size={14} />
                Fees, Payment &amp; Insurance
              </div>
              <p className="text-sm text-charcoal/80 leading-relaxed">
                We participate in most insurance plans. Please provide our
                office with completed and signed insurance forms, your
                insurance card, and any required referral or authorization
                forms prior to or at the time of each visit. For patients
                without medical insurance, full payment is due at the time
                services are rendered by cash, check, or credit card. All
                elective cosmetic procedures must be paid for at the time of
                service.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* What to Bring */}
      <Section bg="sand-light" padding="lg">
        <Reveal>
          <div className="flex items-start gap-4 mb-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blush-light text-blush shrink-0">
              <ListChecks size={20} />
            </div>
            <div>
              <SectionLabel>Your First Visit</SectionLabel>
              <SignatureHeadline
                primary="What to bring,"
                accent="what to expect."
                size="md"
              />
            </div>
          </div>
          <ul className="space-y-4 max-w-2xl">
            {firstVisitItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-charcoal/80">
                <CheckCircle2 size={18} className="text-sage shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-warm-gray text-lg max-w-2xl">
            Plan to spend 30 to 45 minutes at your first visit. We&rsquo;ll review
            your history, listen to your concerns, examine your skin, and develop
            a clear plan together.
          </p>
        </Reveal>
      </Section>

      {/* FAQs */}
      <Section bg="cream" padding="xl" size="narrow">
        <Reveal className="text-center mb-12">
          <SectionLabel align="center">Frequently Asked</SectionLabel>
          <SignatureHeadline
            primary="Common"
            accent="questions."
            align="center"
            size="md"
          />
        </Reveal>
        <Accordion items={faqs} />

        <div className="mt-16 text-center">
          <p className="text-warm-gray mb-6">Still have questions?</p>
          <LinkButton href={`tel:${site.phoneRaw}`} variant="primary" size="lg">
            Call {site.phone}
          </LinkButton>
        </div>
      </Section>

      <BookingCTA />
    </>
  );
}
