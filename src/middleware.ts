import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySession } from '@/lib/auth/session';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get session token from cookie
  const sessionToken = request.cookies.get('career_quest_session')?.value;

  // Admin routes - require authentication and ADMIN role
  if (pathname.startsWith('/cf-admin')) {
    if (!sessionToken) {
      return NextResponse.redirect(new URL('/', request.url));
    }

    const session = await verifySession(sessionToken);
    if (!session) {
      return NextResponse.redirect(new URL('/', request.url));
    }

    // For admin routes, we'll do additional role check in the page/API
    // This middleware just ensures they're authenticated
    return NextResponse.next();
  }

  // Protected routes - require authentication (add as needed)
  const protectedRoutes = ['/dashboard', '/settings', '/profile', '/jobs', '/resume'];
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

  if (isProtectedRoute) {
    if (!sessionToken) {
      // Redirect to login/home page
      return NextResponse.redirect(new URL('/', request.url));
    }

    const session = await verifySession(sessionToken);
    if (!session) {
      // Invalid or expired session
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes - handled by route-specific auth)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public|.*\\.svg|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.webp).*)',
  ],
};
