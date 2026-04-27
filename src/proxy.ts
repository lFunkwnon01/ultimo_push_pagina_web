import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { siteConfig } from '@/config/site';

const { MAINTENANCE_MODE, MINIMAL_MODE } = siteConfig;

const MINIMAL_BLOCKED_PATHS = [
  '/nosotros',
  '/investigacion',
  '/servicios',
  '/noticias',
  '/eventos',
  '/membresia',
  '/socios',
];

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublicAsset =
    pathname.startsWith('/assets/') || pathname.startsWith('/_next/');

  if (isPublicAsset) return NextResponse.next();

  // Mantenimiento global — prioridad máxima
  if (MAINTENANCE_MODE && pathname !== '/mantenimiento') {
    const url = request.nextUrl.clone();
    url.pathname = '/mantenimiento';
    const response = NextResponse.rewrite(url, { status: 503 });
    response.headers.set('Retry-After', '3600');
    return response;
  }

  // Modo minimalista — solo si mantenimiento está desactivado
  if (MINIMAL_MODE && pathname !== '/en-construccion') {
    const isBlocked = MINIMAL_BLOCKED_PATHS.some(
      (path) => pathname === path || pathname.startsWith(path + '/')
    );
    if (isBlocked) {
      return NextResponse.redirect(new URL('/en-construccion', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
