/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
    agentUpgrade: 'security',
  },
  // Enable standard HTTP ETags for 304 conditional validation
  generateEtags: true,

  async redirects() {
    return [
      {
        source: '/php2shell',
        destination: '/php-emergency-patch',
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      {
        // For HTML pages: disable intermediate and browser caching so updates reflect immediately
        source: '/((?!_next/static|_next/image|favicon.ico).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, max-age=0, must-revalidate',
          },
          {
            key: 'Pragma',
            value: 'no-cache',
          },
          {
            key: 'Expires',
            value: '0',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
