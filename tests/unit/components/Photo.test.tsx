import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Photo } from "@/components/ui/Photo";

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
});
