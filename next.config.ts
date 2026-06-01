import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  allowedDevOrigins: ['10.1.37.15'],
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
