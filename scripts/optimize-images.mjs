// Generates the responsive WebP variants that src/lib/imageLoader.ts serves.
// Run after adding or replacing a photo in public/images/:
//   bun run images
// The source JPEGs stay in place: OG cards and JSON-LD still use them.
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const IMAGES_DIR = path.join(process.cwd(), "public", "images");
// Keep in sync with IMAGE_WIDTHS in src/lib/imageLoader.ts.
const WIDTHS = [640, 1024, 1280, 1600];

const sources = (await readdir(IMAGES_DIR)).filter((file) => file.endsWith(".jpg"));

for (const file of sources) {
  const base = file.slice(0, -".jpg".length);
  for (const width of WIDTHS) {
    const out = path.join(IMAGES_DIR, `${base}-${width}.webp`);
    await sharp(path.join(IMAGES_DIR, file))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 72 })
      .toFile(out);
  }
  console.log(`${file} -> ${WIDTHS.map((w) => `${base}-${w}.webp`).join(", ")}`);
}
