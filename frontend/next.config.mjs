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
        // For HTML pages: always revalidate via ETag (no stale HTML)
        source: '/((?!_next/static|_next/image|favicon.ico).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        // For hashed static assets: cache permanently (immutable)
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
