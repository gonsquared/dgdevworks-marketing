import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Logotype } from "@/components/layout/Logotype";

describe("Logotype", () => {
  it("links home with an accessible brand name", () => {
    render(<Logotype />);
    const link = screen.getByRole("link", { name: "Lakbay Kaagapay, home" });
    expect(link).toHaveAttribute("href", "/");
    expect(screen.getByText("Lakbay Kaagapay")).toBeInTheDocument();
  });

  it("hides the decorative signboard chip from assistive tech", () => {
    render(<Logotype />);
    expect(screen.getByText("LK")).toHaveAttribute("aria-hidden", "true");
  });
});
