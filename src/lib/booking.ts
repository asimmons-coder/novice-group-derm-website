// Online booking stays off until the practice approves it. It needs both a
// scheduling address and NEXT_PUBLIC_BOOKING_APPROVED=true. Until then every
// appointment button opens the contact page.
export function bookingOptions(address: string | undefined, approved: string | undefined) {
  const url = address?.trim() ?? '';
  const isLive = approved === 'true' && /^https:\/\//.test(url);
  return {
    url: isLive ? url : '/contact',
    isLive,
    external: isLive,
    cta: isLive ? 'Book Online' : 'Request an Appointment',
  };
}
