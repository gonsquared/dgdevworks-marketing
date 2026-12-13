import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Container, Section } from "@/components/ui/Section";

describe("Container", () => {
  it("centers content at the 1280px max width with gutters", () => {
    render(<Container data-testid="c">x</Container>);
    expect(screen.getByTestId("c")).toHaveClass("mx-auto", "max-w-[1280px]", "px-6");
  });
});

describe("Section", () => {
  it("renders a <section> wrapping its children in a Container by default", () => {
    render(
      <Section data-testid="s">
        <p>child</p>
      </Section>
    );
    const section = screen.getByTestId("s");
    expect(section.tagName).toBe("SECTION");
    expect(section.firstElementChild).toHaveClass("max-w-[1280px]");
  });

  it("skips the Container when bare", () => {
    render(
      <Section bare data-testid="s">
        <p>child</p>
      </Section>
    );
    expect(screen.getByTestId("s").firstElementChild?.tagName).toBe("P");
  });

  it("applies the size gear and rule classes", () => {
    render(
      <Section size="tight" rule="both" data-testid="s">
        x
      </Section>
    );
    const section = screen.getByTestId("s");
    expect(section).toHaveClass("py-12", "border-t", "border-b");
  });

  it("supports full-bleed bands", () => {
    render(
      <Section bleed data-testid="s">
        x
      </Section>
    );
    expect(screen.getByTestId("s")).toHaveClass("grid");
  });
});
