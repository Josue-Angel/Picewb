import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: {
    // Warnings should not fail Vercel deployment builds
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;

