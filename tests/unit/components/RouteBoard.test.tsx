import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { RouteBoard } from "@/components/travel/RouteBoard";
import { destinations } from "@/data/destinations";

describe("RouteBoard", () => {
  it("is headed with the Tagalog and English question", () => {
    render(<RouteBoard />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("Saan tayo? Where to?");
    expect(heading.querySelector('[lang="tl"]')).toHaveTextContent("Saan tayo?");
  });

  it("links every destination in data order", () => {
    render(<RouteBoard />);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual(destinations.map((d) => d.name));
    for (const destination of destinations) {
      expect(screen.getByRole("link", { name: destination.name })).toHaveAttribute(
        "href",
        `/destinations/${destination.slug}`
      );
    }
  });

  it("keeps the dash separators out of the accessibility tree", () => {
    const { container } = render(<RouteBoard />);
    const separators = container.querySelectorAll('[aria-hidden="true"]');
    expect(separators).toHaveLength(destinations.length - 1);
  });
});
