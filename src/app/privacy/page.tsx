import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/components/ui/LegalPage';
import { pageDeliveryMode } from '@/lib/page-delivery';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'How Novice Group Dermatology handles information collected through this website, and what to do with medical questions.',
  path: '/privacy',
});

export default async function PrivacyPage() {
  const onlineRequests = (await pageDeliveryMode()) !== 'off';

  return (
    <LegalPage
      label="Privacy"
      primary="Privacy"
      accent="Policy"
      description="How we handle information collected through this website."
      lastUpdated="December 2026"
      sections={[
        {
          heading: 'Scope of this policy',
          body: (
            <>
              <p>
                This policy describes how {site.legal} (&ldquo;we,&rdquo; &ldquo;us&rdquo;)
                handles information collected through this website. It applies to the website
                only.
              </p>
              <p>
                Your medical records and protected health information are governed by our
                Notice of Privacy Practices under HIPAA, which is provided at the office and
                available on request.
                {onlineRequests &&
                  ' An appointment request sent through this website is not part of your medical record.'}
              </p>
            </>
          ),
        },
        {
          heading: 'Information we collect',
          body: (
            <>
              {onlineRequests ? (
                <p>
                  If you send an appointment request, we receive your name, the phone number or
                email address you give us, whether you have been here before, the general type
                of visit, and the provider and time of day you prefer. We use it to contact you
                about an appointment. The form does not ask about symptoms or conditions. An
                email delivery company carries the request to our practice email.
                </p>
              ) : (
                <p>
                  This website does not collect appointment requests. If you call, text, or email
                  us, we use what you tell us to answer you and to schedule your visit.
                </p>
              )}
              <p>
                The company that hosts this website keeps standard technical logs, such as IP
                addresses and the pages requested, to run and protect the site.
              </p>
              <p>
                This website does not currently use analytics, advertising, or session
                recording tools. We will update this policy before that changes.
              </p>
              <p>
                If you save products in the Skin Shop, the list is stored in your own browser. It
                is not sent to us.
              </p>
            </>
          ),
        },
        {
          heading: 'What we do not do',
          body: (
            <>
              <p>We do not sell, rent, or trade your information to anyone.</p>
              <p>
                We do not use information submitted through this website for marketing without
                your consent. Please do not send medical details by email or text. Call us
                instead.
              </p>
            </>
          ),
        },
        {
          heading: 'Third-party services',
          body: (
            <p>
              This website links to services operated by others, including our online payment
              page, the SkinMedica and Revision Skincare stores, and our social media pages. The
              contact page can show a Google map, which loads only if you select it. Those
              services have their own privacy policies, and this policy does not apply to them.
            </p>
          ),
        },
        {
          heading: 'Children',
          body: (
            <p>
              This website is not directed at children, and we do not knowingly collect
              information from children through it. Appointments for minors are arranged by a
              parent or legal guardian.
            </p>
          ),
        },
        {
          heading: 'Questions',
          body: (
            <p>
              If you have questions about this policy or want to review or delete information
              you submitted through the website, contact us at {site.email} or{' '}
              {site.phone}, or write to us at {site.address.full}.
            </p>
          ),
        },
      ]}
    />
  );
}
