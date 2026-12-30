import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Container } from '@/components/ui/Container';
import { InstagramIcon, FacebookIcon } from '@/components/ui/SocialIcons';
import { providerPath, providerShortName } from '@/lib/providers';
import { providers, site, services } from '@/lib/site';
import { visibleTreatments } from '@/lib/treatments';

const practiceLinks = [
  { label: 'Our Story', href: '/our-story' },
  ...providers.map((provider) => ({
    label: providerShortName(provider),
    href: providerPath(provider.slug),
  })),
  { label: 'Blog', href: '/blog' },
  { label: 'Patient Resources', href: '/patient-resources' },
  { label: 'Insurance', href: '/patient-resources#insurance' },
  { label: 'Forms', href: '/patient-resources#forms' },
  { label: 'Pay Online', href: site.payOnline },
];

const connectLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/novicegroupderm/', icon: InstagramIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/Novice-Group-Dermatology-105346554710060/', icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer data-placement="footer" className="bg-deep-brown text-warm-white">
      <Container size="wide" className="py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="md:col-span-3 lg:col-span-3">
            <Logo variant="light" />
            <p className="mt-6 max-w-xs font-accent text-cream/70 text-lg">
              {site.tagline}
              <br />
              {site.supportingLine}
            </p>

            <ul className="mt-8 space-y-3 text-sm text-cream/70">
              <li className="flex gap-3">
                <MapPin size={16} className="text-sage shrink-0 mt-0.5" />
                <span>{site.address.full}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="text-sage shrink-0 mt-0.5" />
                <span>
                  <a href={site.phoneHref} className="inline-block py-1 hover:text-warm-white transition">
                    Call {site.phone}
                  </a>
                  <br />
                  <a href={site.smsHref} className="inline-block py-1 hover:text-warm-white transition">
                    Text {site.text}
                  </a>
                  <br />
                  <span className="text-cream/70">Fax {site.fax}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="text-sage shrink-0 mt-0.5" />
                <a href={`mailto:${site.email}`} className="hover:text-warm-white transition">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage mb-5">
              Services
            </h2>
            <ul className="space-y-3 text-sm text-cream/80">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="hover:text-warm-white transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
              {visibleTreatments.map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    href={`/treatments/${treatment.slug}`}
                    className="hover:text-warm-white transition-colors"
                  >
                    {treatment.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/skin-shop" className="hover:text-warm-white transition-colors">
                  Skin Shop
                </Link>
              </li>
            </ul>
          </div>

          {/* Practice */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage mb-5">
              Practice
            </h2>
            <ul className="space-y-3 text-sm text-cream/80">
              {practiceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-warm-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage mb-5">
              Connect
            </h2>
            <ul className="space-y-3 text-sm text-cream/80">
              {connectLinks.map((l) => {
                const Icon = l.icon;
                return (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="inline-flex items-center gap-3 hover:text-warm-white transition-colors"
                    >
                      <Icon size={14} className="text-sage" />
                      {l.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={site.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-warm-white transition-colors"
                >
                  Google Reviews
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs text-cream/70">{site.hours}</p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-cream/70">
          <p>
            © {new Date().getFullYear()} {site.legal}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-warm-white transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-warm-white transition">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/accessibility" className="hover:text-warm-white transition">
                Accessibility
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
