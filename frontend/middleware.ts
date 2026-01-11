import { NextRequest, NextResponse } from 'next/server';

// Middleware to protect routes that require authentication
export function middleware(request: NextRequest) {
  // Define protected routes
  const protectedPaths = ['/dashboard'];
  const currentPath = request.nextUrl.pathname;

  // Check if the current path is protected
  const isProtectedPath = protectedPaths.some(path =>
    currentPath === path || currentPath.startsWith(`${path}/`)
  );

  if (isProtectedPath) {
    // Check if the user has a valid session/token
    // We can only check cookies and headers in server-side middleware
    const token = request.cookies.get('token')?.value ||
                  request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      // Redirect to login if no token is found
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // In a real application, you would verify the token with your backend API
    // For now, we'll just check if it exists
  }

  return NextResponse.next();
}

// Specify which paths the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};