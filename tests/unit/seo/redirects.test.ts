import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

interface Redirect {
  source: string;
  destination: string;
  permanent: boolean;
}

const vercel = JSON.parse(readFileSync(path.resolve(__dirname, "../../../vercel.json"), "utf8")) as {
  redirects?: Redirect[];
};

describe("vercel.json redirects for retired routes", () => {
  const redirects = vercel.redirects ?? [];

  it.each([
    ["/services", "/tours"],
    ["/services/:path*", "/tours"],
    ["/work", "/destinations"],
    ["/work/:path*", "/destinations"],
    ["/pricing", "/tours"],
  ])("%s permanently redirects to %s", (source, destination) => {
    expect(redirects).toContainEqual({ source, destination, permanent: true });
  });
});
