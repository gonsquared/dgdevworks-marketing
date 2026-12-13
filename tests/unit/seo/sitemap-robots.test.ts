import { describe, it, expect } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";

describe("app/sitemap.ts", () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);

  it("lists every static page plus every destination and tour", () => {
    expect(entries).toHaveLength(8 + destinations.length + tours.length);
  });

  it("includes each static route", () => {
    for (const route of ["/destinations", "/tours", "/travel-guide", "/about", "/contact", "/credits", "/privacy"]) {
      expect(urls.some((url) => url.endsWith(route))).toBe(true);
    }
  });

  it("includes every destination and tour slug", () => {
    for (const destination of destinations) {
      expect(urls.some((url) => url.endsWith(`/destinations/${destination.slug}`))).toBe(true);
    }
    for (const tour of tours) {
      expect(urls.some((url) => url.endsWith(`/tours/${tour.slug}`))).toBe(true);
    }
  });

  it("uses absolute URLs with no duplicates", () => {
    for (const url of urls) expect(url).toMatch(/^https?:\/\//);
    expect(new Set(urls).size).toBe(urls.length);
  });
});

describe("app/robots.ts", () => {
  const result = robots();

  it("allows crawling of all routes", () => {
    const rules = Array.isArray(result.rules) ? result.rules[0] : result.rules;
    expect(rules.allow).toBe("/");
  });

  it("references the sitemap", () => {
    expect(result.sitemap).toMatch(/\/sitemap\.xml$/);
  });
});
