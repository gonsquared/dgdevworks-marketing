import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TourRow } from "@/components/travel/TourRow";
import { formatPeso, tours } from "@/data/tours";

const tour = tours[0];

describe("TourRow", () => {
  it("renders the tour title as a heading link to its page", () => {
    render(<TourRow tour={tour} />);
    const heading = screen.getByRole("heading", { level: 3, name: tour.title });
    expect(heading.querySelector("a")).toHaveAttribute("href", `/tours/${tour.slug}`);
  });

  it("shows length, pace and the peso price", () => {
    render(<TourRow tour={tour} />);
    expect(screen.getByText(`${tour.days} days, ${tour.nights} nights`)).toBeInTheDocument();
    expect(screen.getByText(tour.pace)).toBeInTheDocument();
    expect(screen.getByText(formatPeso(tour.priceFromPhp))).toBeInTheDocument();
  });

  it("hides the duplicate photo link from keyboard and screen readers", () => {
    const { container } = render(<TourRow tour={tour} />);
    const photoLink = container.querySelector('a[aria-hidden="true"]');
    expect(photoLink).toHaveAttribute("tabindex", "-1");
  });

  it("can render its heading at h2 on index pages", () => {
    render(<TourRow tour={tour} headingLevel="h2" />);
    expect(screen.getByRole("heading", { level: 2, name: tour.title })).toBeInTheDocument();
  });
});
