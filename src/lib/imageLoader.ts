/**
 * next/image loader for the static export. The default optimizer needs a
 * server, so scripts/optimize-images.mjs pre-renders each photo in
 * public/images/ as WebP at these widths, and this loader points every
 * srcset candidate at the smallest variant that covers it.
 */
// 1280 covers common phones: a 412px-wide screen at 2.6x density needs
// ~1081px, which would otherwise jump straight to the 1600px file.
export const IMAGE_WIDTHS = [640, 1024, 1280, 1600] as const;

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (!src.startsWith("/images/") || !src.endsWith(".jpg")) return src;
  const variant = IMAGE_WIDTHS.find((w) => w >= width) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `${src.slice(0, -".jpg".length)}-${variant}.webp`;
}
