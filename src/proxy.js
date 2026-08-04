import { NextResponse } from 'next/server';

export function proxy(request) {
  const authCookie = request.cookies.get('krishi_auth');
  const { pathname } = request.nextUrl;

  // If trying to access protected routes without a cookie, redirect to /login
  if (!authCookie && pathname !== '/login' && pathname !== '/register') {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If already logged in and trying to access auth pages, redirect to /
  if (authCookie && (pathname === '/login' || pathname === '/register')) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
