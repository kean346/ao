import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    const headers = [
      {
        key: 'Content-Security-Policy',
        value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
      },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ];

    if (process.env.VERCEL_ENV === 'preview') {
      headers.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
    }

    return [{ source: '/:path*', headers }];
  },
  experimental: {
    serverActions: { bodySizeLimit: '4350kb' },
    optimizePackageImports: ['lucide-react'],
  },
};

export default nextConfig;
