import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let Vercel handle output natively.
  images: {
    unoptimized: true
  }
};

export default nextConfig;
