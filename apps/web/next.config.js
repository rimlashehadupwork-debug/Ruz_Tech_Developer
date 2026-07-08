/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // External three.js from server bundle to prevent SSR issues
  serverExternalPackages: ['three'],
};

module.exports = nextConfig;