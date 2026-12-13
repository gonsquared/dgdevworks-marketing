import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Static export has no image optimizer, so photos are pre-sized to WebP
    // by scripts/optimize-images.mjs and mapped by this loader.
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    // Match the pre-rendered widths so srcset has no duplicate candidates.
    deviceSizes: [640, 1024, 1600],
    imageSizes: [],
  },
};

export default nextConfig;
