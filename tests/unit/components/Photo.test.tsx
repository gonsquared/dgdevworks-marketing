import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Photo, toAvifSrcSet } from "@/components/ui/Photo";

describe("Photo", () => {
  it("loads the LCP photo eagerly at high fetch priority", () => {
    const { container } = render(<Photo name="hero" priority alt="" />);
    const img = container.querySelector("img")!;
    expect(img.getAttribute("loading")).toBe("eager");
    expect(img.getAttribute("fetchpriority")).toBe("high");
  });

  it("lazy-loads every other photo at default priority", () => {
    const { container } = render(<Photo name="coron" alt="" />);
    const img = container.querySelector("img")!;
    expect(img.getAttribute("loading")).toBe("lazy");
    expect(img.hasAttribute("fetchpriority")).toBe(false);
  });

  it("offers AVIF first, with the WebP <img> as the fallback at the same widths and sizes", () => {
    const { container } = render(<Photo name="hero" sizes="(min-width: 1024px) 50vw, 100vw" alt="" />);
    const source = container.querySelector('picture > source[type="image/avif"]')!;
    const img = container.querySelector("picture > img")!;
    expect(source).not.toBeNull();
    // Width descriptors come from next.config's deviceSizes, which vitest
    // doesn't load, so assert on the loader's file naming, not the widths.
    expect(img.getAttribute("srcset")).toMatch(/^\/images\/hero-\d+\.webp \d+w/);
    expect(source.getAttribute("srcset")).toBe(img.getAttribute("srcset")!.replace(/\.webp/g, ".avif"));
    expect(source.getAttribute("sizes")).toBe(img.getAttribute("sizes"));
  });

  it("keeps <picture> out of layout so the <img> still fills its sized parent", () => {
    const { container } = render(<Photo name="hero" alt="" />);
    expect(container.querySelector("picture")!.className).toBe("contents");
    expect(container.querySelector("img")!.className).toMatch(/\bh-full\b.*\bw-full\b.*\bobject-cover\b/);
  });

  // The "no WebP preload / no double download" guarantee is tested in
  // tests/e2e/images.spec.ts: preload links only exist in server-rendered
  // HTML, so a jsdom check here could never fail.
});

describe("toAvifSrcSet", () => {
  it("swaps only the file extensions, keeping width descriptors", () => {
    expect(toAvifSrcSet("/images/a-640.webp 640w, /images/a-1280.webp 1280w")).toBe(
      "/images/a-640.avif 640w, /images/a-1280.avif 1280w"
    );
  });
});
