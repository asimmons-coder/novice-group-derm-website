import { NextResponse, type NextRequest } from 'next/server';
import { isPublicHost } from '@/lib/release';
import { isDraftTreatment } from '@/lib/treatments';

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const lower = url.pathname.toLowerCase();

  // WordPress ignored letter case, and some QR generators print addresses in
  // capitals.
  if (lower !== url.pathname) {
    url.pathname = lower;
    return NextResponse.redirect(url, 308);
  }

  // Production builds do not contain draft pages. This covers the one way around
  // that: pointing the real domain at a preview deployment.
  const slug = lower.split('/')[2] ?? '';
  if (isPublicHost(request.headers.get('host')) && isDraftTreatment(slug)) {
    return new NextResponse('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });
  }
  return NextResponse.next();
}

// The first matcher is case-sensitive, so ordinary addresses skip this file.
export const config = {
  matcher: ['/((?!_next/|api/|images/|forms/)[^.]*[A-Z][^.]*)', '/treatments/:path*'],
};
