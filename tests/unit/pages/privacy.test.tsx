import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { DISMISSED_KEY } from "@/components/layout/PortfolioDisclosureModal";

async function renderPrivacy(gaId?: string) {
  if (gaId === undefined) delete process.env.NEXT_PUBLIC_GA_ID;
  else process.env.NEXT_PUBLIC_GA_ID = gaId;
  vi.resetModules();
  const { default: PrivacyPage } = await import("@/app/privacy/page");
  render(<PrivacyPage />);
}

describe("/privacy", () => {
  const originalGaId = process.env.NEXT_PUBLIC_GA_ID;

  afterEach(() => {
    cleanup();
    if (originalGaId === undefined) delete process.env.NEXT_PUBLIC_GA_ID;
    else process.env.NEXT_PUBLIC_GA_ID = originalGaId;
  });

  it("names the exact browser-storage keys the site uses", async () => {
    await renderPrivacy();
    expect(screen.getByText(THEME_STORAGE_KEY)).toBeInTheDocument();
    expect(screen.getByText(DISMISSED_KEY)).toBeInTheDocument();
  });

  it("states the enquiry form sends nothing", async () => {
    await renderPrivacy();
    expect(screen.getByText(/Nothing is sent to us or anyone/)).toBeInTheDocument();
  });

  it("says there is no analytics when NEXT_PUBLIC_GA_ID is unset", async () => {
    await renderPrivacy();
    expect(screen.getByText(/doesn't use analytics/)).toBeInTheDocument();
    expect(screen.queryByText(/Google Analytics/)).not.toBeInTheDocument();
  });

  it("discloses Google Analytics when NEXT_PUBLIC_GA_ID is set", async () => {
    await renderPrivacy("G-TEST123");
    expect(screen.getByText(/We use Google Analytics/)).toBeInTheDocument();
  });
});
