/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['explorer.testnet.abs.xyz'],
  },
  // Enable experimental features
  experimental: {
    // Disable the static generation API warning
    typedRoutes: true,
  },
};

module.exports = nextConfig;