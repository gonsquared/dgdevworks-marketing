import Image from "next/image";
import clsx from "clsx";
import { photos } from "@/data/photos";
import type { PhotoKey } from "@/data/types";

export interface PhotoProps {
  name: PhotoKey;
  className?: string;
  /** Responsive sizes hint, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes?: string;
  priority?: boolean;
  /** Pass "" when the photo is decorative next to text that already names the place. */
  alt?: string;
}

/**
 * Renders one of the licensed destination photos from src/data/photos.ts,
 * cropped with object-cover to whatever box the caller gives it.
 */
export function Photo({ name, className, sizes = "100vw", priority = false, alt }: PhotoProps) {
  const photo = photos[name];
  return (
    <Image
      src={photo.src}
      alt={alt ?? photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      priority={priority}
      className={clsx("h-full w-full object-cover", className)}
    />
  );
}
