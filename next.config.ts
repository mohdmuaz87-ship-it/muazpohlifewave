import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep production builds on Webpack for Hostinger compatibility.
  // Turbopack CSS loader was panicking during `next build` on their runners.
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
