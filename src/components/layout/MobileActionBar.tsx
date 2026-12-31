'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarDays, MessageSquare, Phone } from 'lucide-react';
import { booking, site } from '@/lib/site';

const item =
  'flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sage-deep';

// Phones only. Hidden on the contact page, where the form already offers all three.
export function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === '/contact') return null;

  return (
    <>
      <div aria-hidden className="h-[calc(3.5rem+env(safe-area-inset-bottom))] bg-deep-brown md:hidden" />
      <nav
        aria-label="Contact the office"
        data-placement="mobile_bar"
        className="fixed inset-x-0 bottom-0 z-40 flex print:hidden border-t border-sand bg-warm-white pb-[env(safe-area-inset-bottom)] text-charcoal md:hidden"
      >
        <a href={site.phoneHref} className={item}>
          <Phone size={18} aria-hidden />
          Call
        </a>
        <a href={site.smsHref} className={`${item} border-x border-sand`}>
          <MessageSquare size={18} aria-hidden />
          Text
        </a>
        {booking.external ? (
          <a href={booking.url} className={item}>
            <CalendarDays size={18} aria-hidden />
            Book
          </a>
        ) : (
          <Link href={booking.url} className={item}>
            <CalendarDays size={18} aria-hidden />
            Request a visit
          </Link>
        )}
      </nav>
    </>
  );
}
