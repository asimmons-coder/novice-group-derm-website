'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { LinkButton } from '@/components/ui/Button';
import { navLinks, booking, services, site } from '@/lib/site';
import { clsx } from '@/lib/clsx';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    // The page behind the menu is hidden, so the keyboard must not reach it.
    const behind = document.querySelectorAll<HTMLElement>('main, footer, a[href="#main-content"], [data-placement="mobile_bar"]');
    const setBehindMenu = (inert: boolean) => behind.forEach((element) => { element.inert = inert; });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const desktop = window.matchMedia('(min-width: 1280px)');
    const onDesktop = () => setOpen(false);
    setBehindMenu(true);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktop);
    return () => {
      setBehindMenu(false);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [open]);

  return (
    <header
      data-placement="header"
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        open
          ? 'bg-cream'
          : scrolled
            ? 'bg-cream/90 backdrop-blur-md shadow-[0_1px_0_rgba(45,41,38,0.06)]'
            : 'bg-transparent',
      )}
    >
      <nav
        className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 flex items-center justify-between py-4 md:py-5"
        aria-label="Primary"
      >
        <span onClick={() => setOpen(false)}>
          <Logo />
        </span>

        <ul className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => {
            if (link.href !== '/services') {
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block text-[13px] font-medium text-charcoal/80 hover:text-charcoal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              );
            }

            return (
              <li
                key={link.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onFocus={() => setServicesOpen(true)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setServicesOpen(false);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    setServicesOpen(false);
                    event.currentTarget.querySelector<HTMLAnchorElement>('a')?.focus();
                  }
                }}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1.5 text-[13px] font-medium text-charcoal/80 hover:text-charcoal transition-colors"
                  aria-expanded={servicesOpen}
                >
                  {link.label}
                  <ChevronDown
                    size={14}
                    aria-hidden
                    className={clsx(
                      'transition-transform duration-300',
                      servicesOpen && 'rotate-180',
                    )}
                  />
                </Link>

                <div
                  className={clsx(
                    'absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4 transition-all duration-300',
                    servicesOpen
                      ? 'visible translate-y-0 opacity-100'
                      : 'invisible -translate-y-2 opacity-0',
                  )}
                >
                  <div className="overflow-hidden rounded-2xl border border-sand bg-warm-white p-2 shadow-xl">
                    <ul aria-label="Services">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            className="block rounded-xl px-4 py-3 text-[13px] font-medium text-charcoal/80 transition-colors duration-300 hover:bg-sage-light hover:text-charcoal focus-visible:bg-sage-light focus-visible:text-charcoal"
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-1 border-t border-sand pt-1">
                      <Link
                        href="/services"
                        className="block rounded-xl px-4 py-3 text-[13px] font-medium text-sage-deep transition-colors duration-300 hover:bg-sage-light hover:text-charcoal focus-visible:bg-sage-light focus-visible:text-charcoal"
                      >
                        All Services
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="hidden xl:flex items-center gap-5">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-[13px] font-semibold text-charcoal hover:text-sage-deep transition-colors"
          >
            <Phone size={16} aria-hidden />
            <span className="hidden min-[1400px]:inline whitespace-nowrap">{site.phone}</span>
          </a>
          <LinkButton href={booking.url} external={booking.external} variant="primary" size="md">
            {booking.cta}
          </LinkButton>
        </div>

        <div className="xl:hidden flex items-center gap-2 -mr-2">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-warm-white/90 text-charcoal hover:border-sage-deep hover:text-sage-deep transition-colors"
          >
            <Phone size={18} />
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center text-charcoal"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={clsx(
          'xl:hidden fixed inset-0 top-[68px] bg-cream isolation-isolate z-[60] transition-all duration-500',
          open ? 'visible pointer-events-auto' : 'invisible pointer-events-none',
        )}
        style={{ backgroundColor: 'var(--color-cream)' }}
      >
        <div className="flex flex-col h-full overflow-y-auto px-6 pt-8 pb-12">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className="border-b border-sand"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-5 font-display text-3xl text-charcoal hover:text-sage-deep transition-colors"
                >
                  {link.label}
                </Link>
                {link.href === '/services' && (
                  <ul className="pb-4 pl-5 space-y-1">
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          onClick={() => setOpen(false)}
                          className="block py-2 text-sm font-medium text-warm-gray transition-colors hover:text-sage-deep"
                        >
                          {service.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-12" onClick={() => setOpen(false)}>
            <LinkButton href={booking.url} external={booking.external} variant="primary" size="lg" className="w-full">
              {booking.cta}
            </LinkButton>
            <p className="mt-6 text-center text-sm text-warm-gray">
              Or call <a href={site.phoneHref} className="font-semibold text-charcoal">{site.phone}</a>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
