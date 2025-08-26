import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Domains allowlist (alternative to remotePatterns)
    domains: ['images.unsplash.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    // unoptimized: true, // <- เปิดชั่วคราวถ้าต้องการทดสอบว่า image optimization มีปัญหาหรือไม่
  },
};

export default nextConfig;
