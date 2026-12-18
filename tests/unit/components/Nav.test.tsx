import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("next/navigation", () => ({
  usePathname: () => "/tours/palawan-island-trail",
}));

import { Nav } from "@/components/layout/Nav";
import { navLinks } from "@/lib/navLinks";

describe("Nav", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders every primary nav link", () => {
    render(<Nav />);
    const primaryNav = screen.getByRole("navigation", { name: "Primary" });
    for (const link of navLinks) {
      expect(within(primaryNav).getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
    }
  });

  it("renders a persistent 'Get in touch' button opening the portfolio author's contact section in a new tab", () => {
    render(<Nav />);
    const cta = screen.getByRole("link", { name: "Get in touch (opens in new tab)" });
    expect(cta).toHaveAttribute("href", "https://www.dgdevworks.com/#contact");
    // New tab, without giving the opened page a handle on this one.
    expect(cta).toHaveAttribute("target", "_blank");
    expect(cta).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("marks the active route with aria-current=page", () => {
    render(<Nav />);
    const primaryNav = screen.getByRole("navigation", { name: "Primary" });
    // Nested routes keep their section highlighted.
    const activeLink = within(primaryNav).getByRole("link", { name: "Tours" });
    expect(activeLink).toHaveAttribute("aria-current", "page");
    const inactiveLink = within(primaryNav).getByRole("link", { name: "Destinations" });
    expect(inactiveLink).not.toHaveAttribute("aria-current");
  });

  it("hamburger button is keyboard/screen-reader accessible: has an accessible name and correct aria-expanded/aria-controls wiring", async () => {
    render(<Nav />);
    const hamburger = screen.getByRole("button", { name: "Open navigation menu" });
    expect(hamburger).toHaveAttribute("aria-expanded", "false");
    expect(hamburger).toHaveAttribute("aria-controls", "mobile-nav-panel");

    await userEvent.click(hamburger);
    expect(hamburger).toHaveAttribute("aria-expanded", "true");
    // Opening the mobile panel renders a labelled dialog.
    expect(screen.getByRole("dialog", { name: "Site navigation" })).toBeInTheDocument();
  });

  it("inerts the header's own content (logo, plan-my-trip button, hamburger) while the mobile panel is open, and releases it on Escape", async () => {
    render(<Nav />);
    const hamburger = screen.getByRole("button", { name: "Open navigation menu" });

    await userEvent.click(hamburger);
    const headerContent = document.getElementById("site-header-content");
    expect(headerContent).not.toBeNull();
    expect(headerContent).toHaveAttribute("inert");
    expect(headerContent).toHaveAttribute("aria-hidden", "true");

    await userEvent.keyboard("{Escape}");
    expect(headerContent).not.toHaveAttribute("inert");
    expect(headerContent).not.toHaveAttribute("aria-hidden");
    expect(hamburger).toHaveFocus();
  });

  it("uses the 64px header height", () => {
    render(<Nav />);
    const header = screen.getByRole("banner");
    expect(header).toHaveClass("h-16");
  });

  it("hamburger renders an SVG icon, not the old text glyph", () => {
    render(<Nav />);
    const hamburger = screen.getByRole("button", { name: "Open navigation menu" });
    expect(hamburger.querySelector("svg")).not.toBeNull();
    expect(screen.queryByText("☰")).not.toBeInTheDocument();
  });
});
