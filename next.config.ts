import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [{ source: "/projects/:slug", destination: "/#work", permanent: true }];
  },
};

export default nextConfig;
