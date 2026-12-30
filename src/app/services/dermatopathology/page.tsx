import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { SignatureHeadline, SectionLabel } from '@/components/ui/SignatureHeadline';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { BookingCTA } from '@/components/home/BookingCTA';
import { site } from '@/lib/site';
import { images } from '@/lib/images';

export const metadata = pageMetadata({
  title: 'Dermatopathology in Bloomfield Hills, MI',
  description:
    'How skin biopsies are read at Novice Group Dermatology. A lab processes the slides, and Dr. Fred or Dr. Taylor Novice reads them.',
  path: '/services/dermatopathology',
});

const steps = [
  {
    title: 'Biopsy',
    body: 'Performed in our office during your visit, with care to minimize discomfort and scarring.',
  },
  {
    title: 'Lab Processing',
    body: 'Slides are processed by a laboratory. We do not run a pathology lab in the office.',
  },
  {
    title: 'Your Doctor Reads Them',
    body: 'Dr. Fred or Dr. Taylor reads the slides. They can compare what is under the microscope with the exam notes and with the doctor who saw you.',
  },
];

export default function DermatopathologyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }, { name: 'Dermatopathology', path: '/services/dermatopathology' }]}
        label="Dermatopathology"
        primary="Diagnosis,"
        accent="under the microscope."
        description="Dermatopathology is the medical specialty that diagnoses skin disease by examining tissue under the microscope. Two of our dermatologists, Dr. Fred and Dr. Taylor, completed fellowships in it and read the biopsies taken here."
        image={{
          src: images.services.pathology,
          alt: 'Dr. Taylor Novice at a microscope',
        }}
      />

      <Section bg="cream" padding="xl" size="narrow">
        <Reveal>
          <SectionLabel>Our Advantage</SectionLabel>
          <SignatureHeadline
            primary="Dermatologists"
            accent="who read the slides."
            size="lg"
          />
          <div className="mt-8 space-y-5 text-warm-gray text-lg leading-relaxed">
            <p>
              Many practices send a biopsy out and receive a written report from a
              pathologist who has not met the patient.
            </p>
            <p>
              Here, the person reading the slide also practices dermatology in the
              same office. Comparing the slide with how the skin looked is called
              clinicopathologic correlation.
            </p>
            <p>
              Dr. Fred is board-certified in dermatopathology, and Dr. Taylor
              completed a dermatopathology fellowship at the University of
              Michigan. A lab processes the slides, and one of them reads them.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section bg="warm-white" padding="xl">
        <Reveal className="text-center mb-16">
          <SectionLabel align="center">The Process</SectionLabel>
          <SignatureHeadline
            primary="From biopsy"
            accent="to answer."
            align="center"
            size="lg"
          />
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <StaggerItem key={i}>
              <div className="text-center md:text-left bg-cream rounded-3xl p-10 h-full border border-sand">
                <div className="font-display text-6xl text-gold-deep leading-none mb-6 select-none">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-2xl text-charcoal mb-4">{step.title}</h3>
                <p className="text-warm-gray leading-relaxed">{step.body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section bg="deep-brown" padding="lg" size="narrow">
        <Reveal className="text-center">
          <SectionLabel align="center" tone="gold">
            For Referring Physicians
          </SectionLabel>
          <SignatureHeadline
            primary="Consults welcome."
            accent="Slides too."
            align="center"
            size="md"
            className="[&_*]:text-warm-white"
          />
          <p className="mt-8 text-cream/80 text-lg leading-relaxed max-w-2xl mx-auto">
            Dr. Fred and Dr. Taylor accept dermatopathology consults from
            colleagues. If you have a difficult case or a slide you would like a
            second opinion on, we are happy to take a look.
          </p>
          <div className="mt-10">
            <LinkButton href={site.phoneHref} variant="white" size="lg" withArrow>
              Call {site.phone}
            </LinkButton>
          </div>
        </Reveal>
      </Section>

      <BookingCTA />
    </>
  );
}
