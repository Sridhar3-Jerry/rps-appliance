import { servicePaths } from "./src/config/service-paths";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep production builds from replacing assets served by a running dev server.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [320, 420, 640, 768, 1024, 1280, 1440, 1920, 2560],
    imageSizes: [64, 128, 256, 384],
  },
  async redirects() {
    return Object.entries(servicePaths).map(([id, destination]) => ({
      source: `/services/${id}`,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
