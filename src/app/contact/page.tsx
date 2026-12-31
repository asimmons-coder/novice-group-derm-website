import Link from 'next/link';
import { Car, Clock, FileText, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { ContactForm } from '@/components/contact/ContactForm';
import { OfficeMap } from '@/components/contact/OfficeMap';
import { pageDeliveryMode } from '@/lib/page-delivery';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact and Appointments',
  description: `Request an appointment at Novice Group Dermatology, 4120 West Maple Road, Bloomfield Hills, MI. Call ${site.phone} or text ${site.text}.`,
  path: '/contact',
});

const contactItems = [
  { icon: Phone, title: 'Call for appointments', body: site.phone, href: site.phoneHref },
  { icon: MessageSquare, title: 'Text the office', body: site.text, href: site.smsHref },
  { icon: MapPin, title: 'Directions', body: site.address.full, href: site.googleMaps },
  { icon: Clock, title: 'Hours', body: `${site.hours}. Hours may vary.` },
  { icon: Mail, title: 'Email', body: site.email, href: `mailto:${site.email}` },
];

export default async function ContactPage() {
  const mode = await pageDeliveryMode();

  return (
    <>
      <PageHero
        label="Contact"
        primary="Let&rsquo;s get you"
        accent="on the calendar."
        description={`New patients are welcome. Calling is the fastest way to set a date.${
          mode === 'off' ? '' : ' You can also send a request and we will contact you.'
        }`}
        crumbs={[{ name: 'Contact', path: '/contact' }]}
      >
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-charcoal">
          <a href={site.phoneHref} className="inline-flex min-h-11 items-center gap-2.5 text-lg font-semibold underline-offset-4 hover:underline">
            <Phone size={18} className="text-sage-deep" aria-hidden />
            Call {site.phone}
          </a>
          <a href={site.smsHref} className="inline-flex min-h-11 items-center gap-2.5 text-lg font-semibold underline-offset-4 hover:underline">
            <MessageSquare size={18} className="text-sage-deep" aria-hidden />
            Text {site.text}
          </a>
        </div>
      </PageHero>

      <Section bg="cream" padding="lg" className="!pt-0 md:!pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7" id="request">
            <div className="bg-warm-white border border-sand rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm">
              {mode === 'off' ? (
                <>
                  <h2 className="font-display text-3xl text-charcoal mb-3">Make an appointment</h2>
                  <p className="text-warm-gray leading-relaxed">
                    Appointments are made by phone. Call{' '}
                    <a href={site.phoneHref} className="font-semibold text-charcoal underline underline-offset-4">
                      {site.phone}
                    </a>{' '}
                    during office hours, or text{' '}
                    <a href={site.smsHref} className="font-semibold text-charcoal underline underline-offset-4">
                      {site.text}
                    </a>{' '}
                    with your name and a good time to call. Please leave medical details out of texts.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="font-display text-3xl text-charcoal mb-2">Request an appointment</h2>
                  <p className="text-warm-gray mb-8">
                    This is a request, not a confirmed appointment. Our office will contact you to set a
                    date and time.
                  </p>
                  <ContactForm isTestMode={mode === 'mock'} />
                </>
              )}
            </div>
          </div>

          <Reveal className="lg:col-span-5">
            <div className="space-y-4">
              {contactItems.map((contact) => {
                const Icon = contact.icon;
                const Wrapper = contact.href ? 'a' : 'div';
                return (
                  <Wrapper
                    key={contact.title}
                    {...(contact.href ? { href: contact.href } : {})}
                    className="flex gap-5 items-start bg-warm-white border border-sand rounded-2xl p-6 hover:border-sage-deep transition-colors"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-light text-sage-deep shrink-0">
                      <Icon size={18} aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-warm-gray mb-1">
                        {contact.title}
                      </p>
                      <p className="text-charcoal leading-relaxed break-words">{contact.body}</p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>
            <OfficeMap />
          </Reveal>
        </div>
      </Section>

      {/* The printed /visit/#policies address lands here. */}
      <Section bg="warm-white" padding="md" id="policies">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InfoCard icon={FileText} title="Office policies" href="/patient-resources#policies" linkLabel="Read the policies">
            Prescription refills, referrals, payment, and what we need at check-in.
          </InfoCard>
          <InfoCard icon={FileText} title="New patient forms" href="/patient-resources#forms" linkLabel="Get the forms">
            Print the packet and bring it completed, or fill it out when you arrive.
          </InfoCard>
          <InfoCard icon={Car} title="Getting here" href={site.googleMaps} linkLabel="Open in Google Maps">
            We are in Suite 206 at 4120 West Maple Road. Call ahead if you need help with parking or
            getting into the building.
          </InfoCard>
        </div>
      </Section>
    </>
  );
}

interface InfoCardProps {
  icon: typeof FileText;
  title: string;
  href: string;
  linkLabel: string;
  children: React.ReactNode;
}

function InfoCard({ icon: Icon, title, href, linkLabel, children }: InfoCardProps) {
  return (
    <div className="flex flex-col bg-cream border border-sand rounded-2xl p-7">
      <Icon size={20} className="text-sage-deep mb-4" aria-hidden />
      <h2 className="font-display text-xl text-charcoal mb-2">{title}</h2>
      <p className="text-sm text-warm-gray leading-relaxed mb-5">{children}</p>
      <Link
        href={href}
        className="mt-auto inline-flex min-h-11 items-center text-sm font-semibold text-sage-deep underline underline-offset-4 hover:text-charcoal"
      >
        {linkLabel}
      </Link>
    </div>
  );
}
