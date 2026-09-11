import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const CANONICAL_HOST = 'invitations.adinfinity.gr'

/**
 * Host + protocol canonicalisation: anything that isn't
 * https://invitations.adinfinity.gr gets a 308 to it, so Google never sees
 * a www. or http:// duplicate of a page.
 *
 * Only enforced on the production deployment. Vercel sets VERCEL_ENV to
 * "production" there and to "preview" / "development" elsewhere; without the
 * guard every `next dev`, `next start` and preview URL redirected straight to
 * the live site, which made local review of these pages impossible.
 */
export function proxy(request: NextRequest) {
  if (process.env.VERCEL_ENV !== 'production') {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  const hostname = request.headers.get('host') || ''
  const protocol =
    request.headers.get('x-forwarded-proto') ||
    (request.nextUrl.protocol === 'https:' ? 'https' : 'http')

  const hostWithoutWww = hostname.startsWith('www.') ? hostname.slice(4) : hostname
  const isCanonical = hostWithoutWww === CANONICAL_HOST && protocol === 'https'

  if (!isCanonical) {
    const canonicalUrl = new URL(`https://${CANONICAL_HOST}${url.pathname}${url.search}`)
    // 308, not 301: preserves the method for the RSVP/unlock POSTs.
    return NextResponse.redirect(canonicalUrl, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    // Match all routes except static assets and API internals
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)).*)',
  ],
}
