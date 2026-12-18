import { describe, it, expect } from "vitest";
import { business } from "@/data/business";

describe("src/data/business.ts", () => {
  it("names the brand Lakbay Kaagapay", () => {
    expect(business.brandName).toBe("Lakbay Kaagapay");
  });

  it("has travel positioning copy that names real destinations and pesos", () => {
    expect(business.tagline.length).toBeGreaterThan(0);
    expect(business.positioningCopy).toMatch(/Palawan/);
    expect(business.positioningCopy).toMatch(/pesos/);
  });

  it("contactEmail is a syntactically valid email address", () => {
    expect(business.contactEmail).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("phone is a Philippine +63 number", () => {
    expect(business.phone).toMatch(/^\+63 /);
  });

  it("default meta description fits in a search result snippet", () => {
    expect(business.metaDescription.length).toBeGreaterThan(50);
    expect(business.metaDescription.length).toBeLessThanOrEqual(160);
  });
});
