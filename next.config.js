/** @type {import('next').NextConfig} */
const withNextIntl = require('next-intl/plugin')('./i18n.ts');

// Writes public/sw.js and public/workbox-*.js on every production build.
const withPWA = require('next-pwa')({
  dest: 'public',
  register: false, // registration lives in app/pwa.tsx
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
  // Next does not serve these build manifests, so precaching them breaks the install.
  buildExcludes: [/app-build-manifest\.json$/, /middleware-manifest\.json$/],
});

const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["geist"],
};

module.exports = withPWA(withNextIntl(nextConfig));
