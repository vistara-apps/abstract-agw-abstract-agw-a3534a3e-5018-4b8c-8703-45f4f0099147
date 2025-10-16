import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['explorer.testnet.abs.xyz'],
  },
};

export default nextConfig;
