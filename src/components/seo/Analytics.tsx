'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { ANALYTICS_EVENT, pageGroup, track, type AnalyticsEvent } from '@/lib/analytics';
import { site } from '@/lib/site';

// Google Analytics stays off unless BOTH are set: a measurement ID, and
// NEXT_PUBLIC_ANALYTICS_APPROVED=true once the practice has completed its
// privacy review. A measurement ID alone does nothing.
const GA_ID =
  process.env.NEXT_PUBLIC_ANALYTICS_APPROVED === 'true'
    ? process.env.NEXT_PUBLIC_GA_ID?.trim()
    : undefined;

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

// Creates the queue on first use. The library drains it once it loads.
function gtag(...args: unknown[]) {
  const target = window as GtagWindow;
  if (!target.gtag) {
    const queue = (target.dataLayer ??= []);
    // Google's tag requires the arguments object itself, not an array.
    target.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      queue.push(arguments);
    };
    target.gtag('js', new Date());
    target.gtag('config', GA_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: `${site.url}/`,
      page_title: 'site',
      page_referrer: '',
    });
  }
  target.gtag(...args);
}

// One listener for tel:, sms:, mailto:, and CTA links, so pages need no tracking
// code. Placement comes from the nearest data-placement attribute.
function handleClick(event: MouseEvent) {
  const link = (event.target as Element | null)?.closest?.('a');
  if (!link) return;
  const href = link.getAttribute('href') ?? '';
  const placement = (link.closest('[data-placement]')?.getAttribute('data-placement') ??
    'page') as 'page';
  if (href.startsWith('tel:')) track('call_click', { placement });
  else if (href.startsWith('sms:')) track('text_click', { placement });
  else if (href.startsWith('mailto:')) track('email_click', { placement });
  else if (href === '/contact' || href.startsWith('/contact#')) track('appointment_cta_click', { placement });
  else if (href === site.payOnline) track('pay_online_click', { placement });
  else if (href === site.googleMaps) track('directions_click', { placement });
}

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    if (!GA_ID) return;
    const forward = (event: Event) => {
      const { name, props } = (event as CustomEvent<AnalyticsEvent>).detail;
      gtag('event', name, props);
    };
    window.addEventListener(ANALYTICS_EVENT, forward);
    return () => window.removeEventListener(ANALYTICS_EVENT, forward);
  }, []);

  useEffect(() => {
    if (!GA_ID) return;
    const group = pageGroup(pathname);
    gtag('event', 'page_view', { page_location: `${site.url}/${group}`, page_title: group, page_referrer: '' });
  }, [pathname]);

  if (!GA_ID) return null;

  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />;
}
