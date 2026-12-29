import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos are resized by the Unsplash and Pexels CDNs. See src/lib/image-loader.ts
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  async redirects() {
    return [{ source: "/policies", destination: "/policies/shipping-terms", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
