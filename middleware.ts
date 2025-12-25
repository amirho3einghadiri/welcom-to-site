import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { routing } from './lib/routing'

const intlMiddleware = createMiddleware(routing)

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Exclude static files, API routes, and Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_vercel') ||
    pathname.includes('.') ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml'
  ) {
    return NextResponse.next()
  }

  // Admin routes handling - MUST be before intl middleware
  if (pathname.startsWith('/admin')) {
    // ALWAYS allow /admin/login without authentication
    if (pathname === '/admin/login') {
      const token = request.cookies.get('admin_token')?.value
      // If already authenticated, redirect to dashboard
      if (token) {
        const url = new URL('/admin', request.url)
        return NextResponse.redirect(url)
      }
      // Allow access to login page
      return NextResponse.next()
    }

    // Protect all other /admin routes
    const token = request.cookies.get('admin_token')?.value
    if (!token) {
      const url = new URL('/admin/login', request.url)
      // Preserve intended destination
      if (pathname !== '/admin') {
        url.searchParams.set('next', pathname)
      }
      return NextResponse.redirect(url)
    }

    // Admin routes are EN-only, bypass intl middleware
    return NextResponse.next()
  }

  // Apply intl middleware for all other routes (public multilingual routes)
  return intlMiddleware(request)
}

export const config = {
  matcher: [
    // Match all pathnames except for
    // - … if they start with `/api`, `/_next` or `/_vercel`
    // - … the ones containing a dot (e.g. `favicon.ico`)
    '/((?!api|_next|_vercel|.*\\..*).*)',
  ],
}
