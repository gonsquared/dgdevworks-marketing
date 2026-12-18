/**
 * Social card dimensions. Kept in a dependency-free module so src/lib/seo.ts
 * can share it without pulling in ogCard's node:fs and next/og imports.
 */
export const OG_SIZE = { width: 1200, height: 630 };
