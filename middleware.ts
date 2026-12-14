import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './config';

// Get all public routes that should be internationalized
export default createMiddleware({
  locales: locales,
  defaultLocale: defaultLocale,
  localePrefix: 'as-needed'
});

export const config = {
  matcher: [
    // Skip /api, Next internals and every path with a file extension
    // (public files, service worker, sitemap.xml, robots.txt).
    '/((?!api|_next|_vercel|.*\\..*).*)'
  ]
};
