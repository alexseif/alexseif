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
      {
        source: '/ai-systems',
        destination: '/private-ai',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
