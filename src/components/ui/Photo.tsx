import { getImageProps } from "next/image";
import clsx from "clsx";
import { photos } from "@/data/photos";
import imageLoader from "@/lib/imageLoader";
import type { PhotoKey } from "@/data/types";

export interface PhotoProps {
  name: PhotoKey;
  className?: string;
  /** Responsive sizes hint, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes?: string;
  /**
   * Set on the one above-the-fold LCP photo per page. Renders
   * loading="eager" + fetchPriority="high", which the Next 16 docs recommend
   * over the deprecated `priority` prop (and over `preload`, which must not
   * be combined with either).
   */
  priority?: boolean;
  /** Pass "" when the photo is decorative next to text that already names the place. */
  alt?: string;
}

/** The AVIF twin of a WebP srcset built by src/lib/imageLoader.ts (same widths, same names). */
export function toAvifSrcSet(webpSrcSet: string): string {
  return webpSrcSet.replace(/\.webp(?=\s|,|$)/g, ".avif");
}

/**
 * Renders one of the licensed destination photos from src/data/photos.ts,
 * cropped with object-cover to whatever box the caller gives it.
 *
 * Uses getImageProps + <picture> (the Next 16 docs' pattern) so browsers
 * that support AVIF download it (~35% smaller), and the rest fall back to
 * the WebP <img>. No preload link is emitted: Next's <Image> would preload
 * the WebP, and AVIF-capable browsers would then fetch both files. The
 * priority <img> sits near the top of the static HTML, so the parser finds
 * it immediately anyway.
 */
export function Photo({ name, className, sizes = "100vw", priority = false, alt }: PhotoProps) {
  const photo = photos[name];
  const { props } = getImageProps({
    src: photo.src,
    // Explicit, not just via next.config's loaderFile: toAvifSrcSet() relies
    // on this loader's file naming, so tie the two together here.
    loader: imageLoader,
    alt: alt ?? photo.alt,
    width: photo.width,
    height: photo.height,
    sizes,
    ...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {}),
    className: clsx("h-full w-full object-cover", className),
  });
  return (
    // display: contents keeps <picture> out of layout, so the <img> still
    // fills its sized parent exactly as before.
    <picture className="contents">
      {props.srcSet ? <source type="image/avif" srcSet={toAvifSrcSet(props.srcSet)} sizes={props.sizes} /> : null}
      {/* `alt` is already in the spread; repeating it lets jsx-a11y/alt-text
          see it statically. Don't remove it as redundant. */}
      <img {...props} alt={props.alt} />
    </picture>
  );
}
