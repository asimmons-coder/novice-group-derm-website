# Novice Group Dermatology

Public marketing site for Novice Group Dermatology in Bloomfield Hills, Michigan.
Next.js 16 App Router, Tailwind CSS v4, Framer Motion.

Practice facts live in src/lib/site.ts. Do not invent NPIs, review counts,
testimonials, booking URLs, or analytics IDs. No insurance list is published
until the office confirms one. Mohs is coordinated off-site. There is no patient portal.

Optional env: NEXT_PUBLIC_BOOKING_URL and NEXT_PUBLIC_GA_ID. Leave unset without a real value.
Analytics also needs NEXT_PUBLIC_ANALYTICS_APPROVED=true. Online appointment requests are off everywhere unless APPOINTMENT_DELIVERY=live is set together with RESEND_API_KEY and CONTACT_FROM_EMAIL. Online booking needs NEXT_PUBLIC_BOOKING_APPROVED=true as well as the address.
Treatment pages need a recorded physician approval; see src/lib/release.ts.
To see drafts and test the form locally: `npm run build:review && npm run start:review`.
GOOGLE_PLACES_API_KEY (Places API (New), server-only; restrict to that API) enables the live Google review feed; optional GOOGLE_PLACE_ID skips Find Place.

Deployed on Vercel.
