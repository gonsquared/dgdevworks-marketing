// Builds the raster app icons from src/app/icon.svg (the master drawing):
//   src/app/favicon.ico    16, 32 and 48px PNGs packed in one ICO, for
//                          browsers and crawlers that ask for /favicon.ico
//   src/app/apple-icon.png 180px, for iOS home screens
// Run after editing icon.svg:
//   bun run icons
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const APP_DIR = path.join(process.cwd(), "src", "app");
const svg = await readFile(path.join(APP_DIR, "icon.svg"));

// Rasterise at 4x the target size, then downscale, so edges anti-alias.
const render = (source, size) =>
  sharp(source, { density: Math.ceil((72 * size * 4) / 32) })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

/** Packs PNG images into an ICO container (PNG-in-ICO, supported since Windows Vista). */
function toIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0); // width
    entry.writeUInt8(size, 1); // height
    entry.writeUInt8(0, 2); // palette colours
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }
  return Buffer.concat([header, ...entries, ...images.map((image) => image.data)]);
}

const ICO_SIZES = [16, 32, 48];
const icoImages = await Promise.all(ICO_SIZES.map(async (size) => ({ size, data: await render(svg, size) })));
await writeFile(path.join(APP_DIR, "favicon.ico"), toIco(icoImages));

// iOS applies its own rounded mask and shows transparency as black, so the
// touch icon is a full-bleed yellow board (no red edge, which the mask would
// clip unevenly), with the letters scaled into the mask's safe area.
const appleSvg = Buffer.from(
  svg
    .toString()
    .replace(/<rect width="32"[^>]*\/>\s*<rect[^>]*\/>/, '<rect width="32" height="32" fill="#f6c40c"/>')
    .replace('<g fill="#0a2e36">', '<g fill="#0a2e36" transform="translate(16 16) scale(0.8) translate(-16 -16)">')
);
await writeFile(path.join(APP_DIR, "apple-icon.png"), await render(appleSvg, 180));

console.log(`favicon.ico (${ICO_SIZES.join(", ")}px) and apple-icon.png (180px) written to src/app/`);
