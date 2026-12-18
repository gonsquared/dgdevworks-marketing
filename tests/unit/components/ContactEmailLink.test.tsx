import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { ContactEmailLink } from "@/components/ContactEmailLink";
import { PrivacyPolicyLink } from "@/components/PrivacyPolicyModal";
import { business } from "@/data/business";
import { contactEmailNoticeCopy as copy } from "@/data/portfolioDisclosure";

function renderWithLandmarks(ui: React.ReactElement) {
  return render(
    <>
      <header id="site-header-content" />
      <main id="main-content">{ui}</main>
      <footer id="site-footer-content" />
    </>
  );
}

describe("ContactEmailLink", () => {
  it("renders the contact email as a mailto link (the no-JS fallback)", () => {
    renderWithLandmarks(<ContactEmailLink />);
    const link = screen.getByRole("link", { name: business.contactEmail });
    expect(link).toHaveAttribute("href", `mailto:${business.contactEmail}`);
    expect(link).toHaveAttribute("aria-haspopup", "dialog");
  });

  it("opens the portfolio notice instead of following the mailto link", async () => {
    renderWithLandmarks(<ContactEmailLink />);
    const link = screen.getByRole("link", { name: business.contactEmail });

    // userEvent dispatches a cancelable click; the handler must cancel it.
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    link.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);

    const dialog = await screen.findByRole("dialog", { name: copy.heading });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveTextContent(business.contactEmail);
    expect(dialog).toHaveTextContent(copy.realSiteBody);
  });

  it("focuses Back, inerts the background, and is portalled outside <main>", async () => {
    renderWithLandmarks(<ContactEmailLink />);
    await userEvent.click(screen.getByRole("link", { name: business.contactEmail }));

    const dialog = await screen.findByRole("dialog");
    expect(screen.getByRole("button", { name: copy.backLabel })).toHaveFocus();
    expect(document.getElementById("main-content")).toHaveAttribute("inert");
    expect(document.getElementById("main-content")?.contains(dialog)).toBe(false);
  });

  it("Back only closes the modal: no navigation, inert released, focus back on the link", async () => {
    renderWithLandmarks(<ContactEmailLink />);
    const link = screen.getByRole("link", { name: business.contactEmail });
    const hrefBefore = window.location.href;

    await userEvent.click(link);
    await userEvent.click(await screen.findByRole("button", { name: copy.backLabel }));

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(window.location.href).toBe(hrefBefore);
    expect(document.getElementById("main-content")).not.toHaveAttribute("inert");
    expect(link).toHaveFocus();
  });

  it("has no other action in the panel besides Back", async () => {
    renderWithLandmarks(<ContactEmailLink />);
    await userEvent.click(screen.getByRole("link", { name: business.contactEmail }));
    const dialog = await screen.findByRole("dialog");

    expect(dialog.querySelectorAll("button, a[href]")).toHaveLength(1);
  });

  it("also closes on Escape", async () => {
    renderWithLandmarks(<ContactEmailLink />);
    await userEvent.click(screen.getByRole("link", { name: business.contactEmail }));
    await screen.findByRole("dialog");

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("closes on a backdrop click, but not on a click inside the panel", async () => {
    renderWithLandmarks(<ContactEmailLink />);
    await userEvent.click(screen.getByRole("link", { name: business.contactEmail }));
    const dialog = await screen.findByRole("dialog");

    await userEvent.click(screen.getByRole("heading", { name: copy.heading }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await userEvent.click(dialog.parentElement as HTMLElement);
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("keeps Tab and Shift+Tab on Back, the only control", async () => {
    renderWithLandmarks(<ContactEmailLink />);
    await userEvent.click(screen.getByRole("link", { name: business.contactEmail }));
    const back = await screen.findByRole("button", { name: copy.backLabel });

    await userEvent.tab();
    expect(back).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(back).toHaveFocus();
  });

  it("opens the notice on a middle-click too, but ignores a right-click", async () => {
    renderWithLandmarks(<ContactEmailLink />);
    const link = screen.getByRole("link", { name: business.contactEmail });

    const rightClick = new MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 2 });
    link.dispatchEvent(rightClick);
    expect(rightClick.defaultPrevented).toBe(false);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    const middleClick = new MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 1 });
    link.dispatchEvent(middleClick);
    expect(middleClick.defaultPrevented).toBe(true);
    expect(await screen.findByRole("dialog", { name: copy.heading })).toBeInTheDocument();
  });

  it("has no axe violations while open", async () => {
    renderWithLandmarks(<ContactEmailLink />);
    await userEvent.click(screen.getByRole("link", { name: business.contactEmail }));
    await screen.findByRole("dialog");

    const results = await axe(document.body);
    expect(results.violations).toEqual([]);
  });

  it("inside the privacy policy, Escape closes only the notice, not the policy underneath", async () => {
    renderWithLandmarks(<PrivacyPolicyLink />);
    await userEvent.click(screen.getByRole("button", { name: "Privacy Policy" }));
    await screen.findByRole("dialog", { name: "Privacy Policy" });

    await userEvent.click(screen.getByRole("link", { name: business.contactEmail }));
    await screen.findByRole("dialog", { name: copy.heading });

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog", { name: copy.heading })).not.toBeInTheDocument());
    expect(screen.getByRole("dialog", { name: "Privacy Policy" })).toBeInTheDocument();
  });
});
