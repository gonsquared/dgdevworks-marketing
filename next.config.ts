import type { NextConfig } from "next";
import { IMAGE_WIDTHS } from "./src/lib/imageLoader";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Static export has no image optimizer, so photos are pre-sized to WebP
    // by scripts/optimize-images.mjs and mapped by this loader.
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    // Match the pre-rendered widths so srcset has no duplicate candidates.
    deviceSizes: [...IMAGE_WIDTHS],
    imageSizes: [],
  },
};

export default nextConfig;
