"use client";

import { useSyncExternalStore } from "react";
import clsx from "clsx";
import {
  applyTheme,
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
  type Theme,
} from "@/lib/theme";

export interface ThemeToggleProps {
  className?: string;
}

/**
 * Light/dark theme toggle, drawn as a day/night slider (sun over Lagoon sky,
 * moon over Deep Sulu night). The visuals are keyed off `html[data-theme]` in
 * globals.css, so the slider shows the right state before hydration; React
 * only drives the accessible name and pressed state. Reads the current theme via
 * useSyncExternalStore (server snapshot "light" during SSR/hydration,
 * swapping to the real client value in one follow-up render) — the
 * framework-native equivalent of a manual `mounted` guard, avoiding
 * hydration mismatches without a useState+useEffect dance.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const theme: Theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

  function toggle() {
    applyTheme(theme === "light" ? "dark" : "light");
  }

  const isDark = theme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={label}
      title={label}
      className={clsx("theme-switch", className)}
    >
      <span aria-hidden="true" className="theme-switch-stars" />
      <span aria-hidden="true" className="theme-switch-clouds" />
      <span aria-hidden="true" className="theme-switch-knob">
        <span className="theme-switch-crater theme-switch-crater-a" />
        <span className="theme-switch-crater theme-switch-crater-b" />
        <span className="theme-switch-crater theme-switch-crater-c" />
      </span>
    </button>
  );
}
