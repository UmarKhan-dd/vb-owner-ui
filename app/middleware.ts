import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';

const handleI18nRouting = createMiddleware({
  locales: ['en', 'ar'],
  defaultLocale: 'ar',
  localePrefix: 'always'
});

export default async function middleware(request: NextRequest) {
  // Handle internationalization first
  const response = handleI18nRouting(request);
  const { pathname } = request.nextUrl;
  
  // Skip authentication checks for:
  // - Login page
  // - Next.js internal routes
  // - Static assets
  if (
    pathname.includes('/login') ||
    pathname.includes('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.')
  ) {
    return response;
  }

  const isGuest = request.cookies.get('guest-mode')?.value === 'true';

  return response;
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)']
};
