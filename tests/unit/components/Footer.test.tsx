import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Footer } from "@/components/layout/Footer";
import { business } from "@/data/business";
import { destinations } from "@/data/destinations";

describe("Footer", () => {
  it("renders as a landmark with role=contentinfo", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("shows the contact email as a mailto link", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: business.contactEmail })).toHaveAttribute(
      "href",
      `mailto:${business.contactEmail}`
    );
  });

  it("links to every destination guide", () => {
    render(<Footer />);
    const nav = screen.getByRole("navigation", { name: "Destinations" });
    for (const destination of destinations) {
      expect(within(nav).getByRole("link", { name: destination.name })).toHaveAttribute(
        "href",
        `/destinations/${destination.slug}`
      );
    }
  });

  it("links to the photo credits page required by the CC licenses", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Photo credits" })).toHaveAttribute("href", "/credits");
  });

  it("opens the privacy policy modal", async () => {
    render(<Footer />);
    await userEvent.click(screen.getByRole("button", { name: "Privacy" }));
    expect(await screen.findByRole("dialog", { name: "Privacy Policy" })).toBeInTheDocument();
  });

  it("all external links use target=_blank rel=noopener noreferrer", () => {
    render(<Footer />);
    for (const name of [/Facebook/, /Instagram/]) {
      const link = screen.getByRole("link", { name });
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("states the copyright and that this is a portfolio project", () => {
    render(<Footer />);
    expect(
      screen.getByText(new RegExp(`© ${new Date().getFullYear()} Lakbay Kaagapay. A portfolio project`))
    ).toBeInTheDocument();
  });
});
