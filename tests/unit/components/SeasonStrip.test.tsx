import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { SeasonStrip } from "@/components/travel/SeasonStrip";

describe("SeasonStrip", () => {
  it("lists all twelve months in order", () => {
    render(<SeasonStrip />);
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(12);
    expect(items[0]).toHaveTextContent("Jan");
    expect(items[11]).toHaveTextContent("Dec");
  });

  it("labels each month's season in text, not colour alone", () => {
    render(<SeasonStrip />);
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    for (const item of items) {
      expect(item.textContent).toMatch(/Cool|Hot|Wet/);
    }
  });

  it("renders a legend for the three seasons", () => {
    const { container } = render(<SeasonStrip />);
    const terms = [...container.querySelectorAll("dt")].map((dt) => dt.textContent);
    expect(terms).toEqual(["Cool and dry", "Hot and dry", "Wet"]);
  });
});
