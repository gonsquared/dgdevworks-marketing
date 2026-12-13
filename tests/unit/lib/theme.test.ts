import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  applyTheme,
  getServerThemeSnapshot,
  getThemeSnapshot,
  readStoredTheme,
  themeInitScript,
  THEME_STORAGE_KEY,
} from "@/lib/theme";

describe("src/lib/theme.ts", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("themeInitScript is a static string with no template interpolation (XSS-safe to inline)", () => {
    expect(themeInitScript).toContain("data-theme");
    expect(themeInitScript).toContain(THEME_STORAGE_KEY);
    expect(themeInitScript).not.toMatch(/\$\{/);
  });

  it("themeInitScript defaults to light, and to light when storage throws", () => {
    expect(themeInitScript).toContain('stored === "dark" ? "dark" : "light"');
    expect(themeInitScript).toMatch(/catch[\s\S]*"light"/);
  });

  it("getServerThemeSnapshot always returns 'light' (deterministic SSR snapshot)", () => {
    expect(getServerThemeSnapshot()).toBe("light");
  });

  it("readStoredTheme defaults to 'light' and returns 'dark' only when stored", () => {
    expect(readStoredTheme()).toBe("light");
    window.localStorage.setItem(THEME_STORAGE_KEY, "dark");
    expect(readStoredTheme()).toBe("dark");
    window.localStorage.setItem(THEME_STORAGE_KEY, "sepia");
    expect(readStoredTheme()).toBe("light");
  });

  it("applyTheme sets data-theme and persists the choice", () => {
    applyTheme("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    applyTheme("light");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it("applyTheme still applies the theme when localStorage throws", () => {
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(() => applyTheme("dark")).not.toThrow();
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    spy.mockRestore();
  });

  it("getThemeSnapshot reflects the stored theme", () => {
    applyTheme("dark");
    expect(getThemeSnapshot()).toBe("dark");
  });
});
