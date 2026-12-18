import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "@/components/ui/Button";

describe("Button primitive", () => {
  it("renders as a <button> when no href is given, and fires onClick", async () => {
    const onClick = vi.fn();
    render(
      <Button variant="solid" onClick={onClick}>
        Send message
      </Button>
    );
    const btn = screen.getByRole("button", { name: "Send message" });
    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("renders as a next/link for internal hrefs (no target/rel needed)", () => {
    render(
      <Button href="/contact" variant="outline">
        Send a message
      </Button>
    );
    const link = screen.getByRole("link", { name: "Send a message" });
    expect(link).toHaveAttribute("href", "/contact");
    expect(link).not.toHaveAttribute("target");
  });

  it("external links always render with target=_blank and rel=noopener noreferrer (security requirement)", () => {
    render(
      <Button href="https://cal.com/dgdevworks/placeholder" external variant="solid">
        Book a call
      </Button>
    );
    const link = screen.getByRole("link", { name: "Book a call (opens in new tab)" });
    expect(link).toHaveAttribute("href", "https://cal.com/dgdevworks/placeholder");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("external links show a decorative new-tab icon that screen readers skip", () => {
    render(
      <Button href="https://example.com/" external>
        Visit
      </Button>
    );
    const icon = screen.getByRole("link").querySelector("svg");
    expect(icon).not.toBeNull();
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });

  it("internal links get no new-tab icon or suffix", () => {
    render(<Button href="/tours">Browse tours</Button>);
    const link = screen.getByRole("link", { name: "Browse tours" });
    expect(link.querySelector("svg")).toBeNull();
    expect(link).not.toHaveAttribute("target");
  });

  it("disabled button state prevents interaction", async () => {
    const onClick = vi.fn();
    render(
      <Button variant="solid" disabled onClick={onClick}>
        Sending…
      </Button>
    );
    const btn = screen.getByRole("button", { name: "Sending…" });
    expect(btn).toBeDisabled();
    await userEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("submit type is passed through for use inside forms", () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole("button", { name: "Submit" })).toHaveAttribute("type", "submit");
  });

  it("does not apply the retired accent glow shadow, and uses the pill radius", () => {
    render(
      <Button variant="solid" href="/contact">
        Send a message
      </Button>
    );
    const link = screen.getByRole("link", { name: "Send a message" });
    expect(link.className).not.toContain("shadow-[var(--shadow-glow-accent)]");
    expect(link).toHaveClass("rounded-full");
  });
});

describe("Button: mailto/tel links", () => {
  it("renders a plain anchor with no new tab for mailto: links", () => {
    render(
      <Button href="mailto:someone@example.com" variant="outline">
        Email me
      </Button>
    );
    const link = screen.getByRole("link", { name: "Email me" });
    expect(link).toHaveAttribute("href", "mailto:someone@example.com");
    expect(link).not.toHaveAttribute("target");
    expect(link).not.toHaveAttribute("rel");
  });
});
