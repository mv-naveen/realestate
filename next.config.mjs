/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  agentRules: false,
  async redirects() {
    return [
      { source: '/properties', destination: '/', permanent: false },
      { source: '/partners', destination: '/', permanent: false },
      { source: '/investors', destination: '/', permanent: false },
      { source: '/roadmap', destination: '/', permanent: false },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/src/assets/images/:path*',
        destination: '/assets/images/:path*',
      },
      {
        source: '/public/:path*',
        destination: '/:path*',
      },
    ];
  },
};

export default nextConfig;
