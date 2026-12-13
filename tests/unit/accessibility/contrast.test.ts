import { describe, it, expect } from "vitest";

/**
 * WCAG 2.1 contrast-ratio checks for the token pairs used for text and
 * controls. Values are transcribed from src/app/globals.css — keep them in
 * sync when the palette changes.
 */

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(a: string, b: string): number {
  const [darker, lighter] = [relativeLuminance(hexToRgb(a)), relativeLuminance(hexToRgb(b))].sort((x, y) => x - y);
  return (lighter + 0.05) / (darker + 0.05);
}

const THEMES = {
  light: {
    bg: "#f3f7f6",
    surface: "#ffffff",
    textPrimary: "#0a2e36",
    textSecondary: "#3f5d63",
    textTertiary: "#4f6a6e",
    accent: "#0b6f6c",
    accentOnFill: "#ffffff",
    accentSoft: "#d7efec",
    error: "#b8321f",
  },
  dark: {
    bg: "#06222a",
    surface: "#0b2f38",
    textPrimary: "#e6f0ee",
    textSecondary: "#a3bcb9",
    textTertiary: "#8fa9a7",
    accent: "#5ccfc4",
    accentOnFill: "#06222a",
    accentSoft: "#0f3a40",
    error: "#ff7a62",
  },
};

describe.each(Object.entries(THEMES))("Color contrast — %s theme", (_name, t) => {
  it("primary, secondary and tertiary text meet 4.5:1 on bg and surface", () => {
    for (const text of [t.textPrimary, t.textSecondary, t.textTertiary]) {
      expect(contrastRatio(text, t.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(text, t.surface)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("accent links meet 4.5:1 on bg and surface", () => {
    expect(contrastRatio(t.accent, t.bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(t.accent, t.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it("solid button text meets 4.5:1 on the accent fill", () => {
    expect(contrastRatio(t.accentOnFill, t.accent)).toBeGreaterThanOrEqual(4.5);
  });

  it("secondary text stays legible on the cool-season fill", () => {
    expect(contrastRatio(t.textSecondary, t.accentSoft)).toBeGreaterThanOrEqual(4.5);
  });

  it("error text meets 4.5:1 on surface", () => {
    expect(contrastRatio(t.error, t.surface)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("Color contrast — route signboard", () => {
  it("signboard ink on jeepney yellow meets 4.5:1", () => {
    expect(contrastRatio("#0a2e36", "#f6c40c")).toBeGreaterThanOrEqual(4.5);
  });

  it("decorative red separators meet 3:1 non-text contrast on yellow", () => {
    expect(contrastRatio("#b8321f", "#f6c40c")).toBeGreaterThanOrEqual(3);
  });

  it("white hero text on the Deep Sulu overlay meets 4.5:1", () => {
    expect(contrastRatio("#ffffff", "#0a2e36")).toBeGreaterThanOrEqual(4.5);
  });
});
