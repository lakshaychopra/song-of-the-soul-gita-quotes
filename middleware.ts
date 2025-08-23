import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Check if it's an admin route (but not the login page)
  if (path.startsWith('/admin') && path !== '/admin/login') {
    const token = request.cookies.get('admin-token')?.value;
    
    if (!token) {
      console.log('No token found, redirecting to login');
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    
    // For now, just check if token exists
    // JWT verification in middleware is complex in Next.js
    // We'll verify the token in the admin page itself
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};