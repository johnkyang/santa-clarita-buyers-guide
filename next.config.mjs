/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance optimizations
  compress: true,
  poweredByHeader: false,

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },

  // Production optimizations
  reactStrictMode: true,
  swcMinify: true,

  // Permanent (301) redirects consolidating cannibalized duplicate URLs onto a
  // single canonical page per query. See SEO_MASTER_PLAN.md "Redirect map".
  async redirects() {
    return [
      {
        // Duplicate first-time-buyer guide (no unique title, stale 2025 copy).
        source: '/guides/first-time-buyer',
        destination: '/first-time-buyer-guide',
        statusCode: 301,
      },
      {
        // Orphaned duplicate of the DPA page; keep the nav-linked URL as survivor.
        source: '/down-payment-assistance-programs',
        destination: '/down-payment-assistance',
        statusCode: 301,
      },
      {
        // Retired stale Jan-2025 market report → consolidate onto the live market hub.
        source: '/blog/santa-clarita-market-report-january-2025',
        destination: '/santa-clarita-real-estate-market',
        statusCode: 301,
      },
    ];
  },

  // Header optimizations for better caching and security
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|gif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
