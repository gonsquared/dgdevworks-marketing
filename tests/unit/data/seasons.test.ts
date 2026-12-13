import { describe, it, expect } from "vitest";
import { months } from "@/data/seasons";

describe("src/data/seasons.ts", () => {
  it("has twelve months in calendar order", () => {
    expect(months.map((m) => m.short)).toEqual([
      "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ]);
  });

  it("puts the habagat (wet) season from June to October", () => {
    const wet = months.filter((m) => m.season === "wet").map((m) => m.short);
    expect(wet).toEqual(["Jun", "Jul", "Aug", "Sep", "Oct"]);
  });

  it("anchors January on Sinulog", () => {
    expect(months[0].event).toMatch(/Sinulog/);
  });
});
