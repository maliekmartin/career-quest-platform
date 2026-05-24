import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // TEMPORARY: Middleware disabled to restore site
  // Database calls in verifySession() are not compatible with Edge runtime
  // Protection is still enforced at the API route level and page level
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
