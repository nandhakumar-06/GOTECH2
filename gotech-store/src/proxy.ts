import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// In-memory store for basic rate limiting demonstration
// In production, use Redis (e.g., Upstash)
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();

export default function proxy(request: NextRequest) {
  // 1. Basic Rate Limiting Check (per IP)
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown-ip';
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 60; // Max 60 requests per minute

  const limitData = rateLimitMap.get(ip);
  if (limitData && now - limitData.timestamp < windowMs) {
    if (limitData.count >= maxRequests) {
      return new NextResponse('Too Many Requests', { status: 429 });
    }
    rateLimitMap.set(ip, { count: limitData.count + 1, timestamp: limitData.timestamp });
  } else {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
  }

  // 2. Authorization Checks (Mock Example)
  // If the user tries to access a protected route like /admin
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Check for a session cookie (this would normally use Auth.js / NextAuth)
    const sessionToken = request.cookies.get('__Secure-next-auth.session-token');
    
    if (!sessionToken) {
      // Redirect to login or return 401
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // Return normal response
  const response = NextResponse.next();
  return response;
}

export const config = {
  // Apply middleware to all routes except static assets and images
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
