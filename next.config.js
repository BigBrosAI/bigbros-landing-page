/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: { formats: ['image/avif', 'image/webp'] },
  // Keep links from the previous bigbrosai.com working.
  async redirects() {
    return [
      // One address for search engines: bigbrosai.com pages move to www.
      { source: '/:path*', has: [{ type: 'host', value: 'bigbrosai.com' }], destination: 'https://www.bigbrosai.com/:path*', permanent: true },
      { source: '/features', destination: '/products', permanent: true },
      { source: '/product/email', destination: '/products/email-api', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      // Documentation lives on its own site.
      { source: '/docs/:path*', destination: 'https://docs.bigbrosai.com/:path*', permanent: true },
    ];
  },
};

module.exports = nextConfig;
