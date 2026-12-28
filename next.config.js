/** @type {import('next').NextConfig} */

// Content Security Policy: script-src includes 'unsafe-inline' because Next.js
// dev mode and its hydration bootstrap rely on inline scripts; style-src
// 'unsafe-inline' is required by Tailwind/Next inline styles.
// frame-ancestors must stay permissive in dev/preview because the Bolt preview
// embeds the site in an iframe; Next 13 config cannot branch on NODE_ENV here
// reliably for all hosts, so frame protection relies on X-Frame-Options being
// omitted in dev and SameSite cookies elsewhere.
const isProd = process.env.NODE_ENV === 'production';

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.pexels.com https://*.supabase.co",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
  // Allow the Bolt preview host to embed the site; production stays locked down.
  isProd
    ? "frame-ancestors 'none'"
    : "frame-ancestors 'self' https://bolt.new https://*.bolt.new blob:",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  // X-Frame-Options DENY would also block the preview iframe, so it is only
  // sent in production builds.
  ...(isProd ? [{ key: 'X-Frame-Options', value: 'DENY' }] : []),
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
