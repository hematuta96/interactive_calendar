import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: '/interactive_calendar',
  images: {
    unoptimized: true
  }
};

export default nextConfig;
