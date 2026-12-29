/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // The host opens public/v2/index.html for /v2/ by itself; `next dev` needs telling.
  ...(process.env.NODE_ENV === 'development' && {
    rewrites: async () => [
      { source: '/v2/', destination: '/v2/index.html' },
      { source: '/v2/archive/', destination: '/v2/archive/index.html' },
    ],
  }),
  images: {
    unoptimized: true, // Required for static export
  },
  // Trailing slashes for consistency
  trailingSlash: true,
  // Disable x-powered-by header
  poweredByHeader: false,
  // Optimize production build
  compress: true,
  productionBrowserSourceMaps: false,
  // React strict mode
  reactStrictMode: true,
};

module.exports = nextConfig;
