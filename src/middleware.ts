import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Pre-launch lockdown: Only allow public marketing pages
  // All protected routes have been removed for waitlist phase
  return NextResponse.next();
}

// Middleware not needed during pre-launch waitlist phase
export const config = {
  matcher: [],
};
