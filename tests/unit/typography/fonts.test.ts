import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Source-inspection tests for font wiring: next/font/google is resolved at
 * Next's build time and isn't renderable under Vitest/jsdom.
 */

const SRC_DIR = path.resolve(__dirname, "../../../src");
const layoutSource = readFileSync(path.join(SRC_DIR, "app/layout.tsx"), "utf8");
const globalsCss = readFileSync(path.join(SRC_DIR, "app/globals.css"), "utf8");
const ogCardSource = readFileSync(path.join(SRC_DIR, "lib/ogCard.tsx"), "utf8");

describe("font wiring", () => {
  it("loads Big Shoulders (with its optical-size axis) and Figtree from next/font/google", () => {
    expect(layoutSource).toMatch(/import\s*{\s*Big_Shoulders,\s*Figtree\s*}\s*from\s*"next\/font\/google"/);
    expect(layoutSource).toMatch(/Big_Shoulders\(\s*{[\s\S]*?axes:\s*\["opsz"\]/);
  });

  it("exposes both font variables on <html>", () => {
    const className = layoutSource.match(/className=\{`([^`]+)`\}/)?.[1] ?? "";
    expect(className).toContain("${figtree.variable}");
    expect(className).toContain("${bigShoulders.variable}");
  });

  it("maps the role tokens to the font variables", () => {
    expect(globalsCss).toMatch(/--font-heading:\s*var\(--font-big-shoulders\)/);
    expect(globalsCss).toMatch(/--font-sans:\s*var\(--font-figtree\)/);
  });

  it("drops the previous brand's fonts entirely", () => {
    for (const source of [layoutSource, globalsCss]) {
      expect(source).not.toMatch(/Space_Grotesk|IBM_Plex_Mono|--font-inter\b|font-mono-annotation/);
    }
  });

  it("display headings use the heading font", () => {
    for (const cls of ["heading-masthead", "heading-display", "heading-h2", "heading-h3"]) {
      const block = globalsCss.match(new RegExp(`\\.${cls}\\s*{([^}]+)}`))?.[1] ?? "";
      expect(block, cls).toMatch(/font-family:\s*var\(--font-heading\)/);
    }
  });

  it("OG cards don't depend on next/font", () => {
    expect(ogCardSource).not.toMatch(/from\s+"next\/font/);
  });
});
