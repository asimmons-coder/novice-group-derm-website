import { NextResponse, type NextRequest } from 'next/server';

// WordPress ignored letter case, and some QR generators print addresses in
// capitals. The matcher is case-sensitive, so ordinary addresses skip this.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const lower = url.pathname.toLowerCase();
  if (lower === url.pathname) return NextResponse.next();
  url.pathname = lower;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: '/((?!_next/|api/|images/|forms/)[^.]*[A-Z][^.]*)',
};
