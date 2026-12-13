import { describe, it, expect, vi, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { axe } from "vitest-axe";

let currentPathname = "/";
vi.mock("next/navigation", () => ({
  usePathname: () => currentPathname,
  useSearchParams: () => new URLSearchParams(),
  notFound: () => {
    throw new Error("notFound");
  },
}));

import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

import HomePage from "@/app/page";
import DestinationsPage from "@/app/destinations/page";
import DestinationPage from "@/app/destinations/[slug]/page";
import ToursPage from "@/app/tours/page";
import TourPage from "@/app/tours/[slug]/page";
import TravelGuidePage from "@/app/travel-guide/page";
import AboutPage from "@/app/about/page";
import ContactPage from "@/app/contact/page";
import CreditsPage from "@/app/credits/page";
import PrivacyPage from "@/app/privacy/page";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";

/**
 * Renders Nav + page + Footer (approximating the root layout) and runs an
 * axe scan. This is a jsdom-level audit; the Playwright suite repeats it in
 * a real browser.
 */
async function renderFullPage(pathname: string, content: React.ReactElement) {
  currentPathname = pathname;
  return render(
    <>
      <Nav />
      <main id="main-content">{content}</main>
      <Footer />
    </>
  );
}

afterEach(() => {
  cleanup();
});

const BLOCKING = new Set(["critical", "serious"]);

async function assertNoSeriousViolations(container: HTMLElement, route: string) {
  const results = await axe(container);
  const blocking = results.violations.filter((v) => BLOCKING.has(v.impact ?? ""));
  expect(
    blocking,
    blocking.map((v) => `[${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} node(s)) on ${route}`).join("\n")
  ).toEqual([]);
}

describe("Accessibility audit — axe scan across every page", () => {
  const staticPages: [string, () => React.ReactElement][] = [
    ["/", () => <HomePage />],
    ["/destinations", () => <DestinationsPage />],
    ["/tours", () => <ToursPage />],
    ["/travel-guide", () => <TravelGuidePage />],
    ["/about", () => <AboutPage />],
    ["/contact", () => <ContactPage />],
    ["/credits", () => <CreditsPage />],
    ["/privacy", () => <PrivacyPage />],
  ];

  it.each(staticPages)("%s has no critical/serious axe violations", async (route, page) => {
    const { container } = await renderFullPage(route, page());
    await assertNoSeriousViolations(container, route);
  });

  it.each(destinations.map((d) => d.slug))("/destinations/%s has no critical/serious axe violations", async (slug) => {
    const element = await DestinationPage({ params: Promise.resolve({ slug }) });
    const { container } = await renderFullPage(`/destinations/${slug}`, element);
    await assertNoSeriousViolations(container, `/destinations/${slug}`);
  });

  it.each(tours.map((t) => t.slug))("/tours/%s has no critical/serious axe violations", async (slug) => {
    const element = await TourPage({ params: Promise.resolve({ slug }) });
    const { container } = await renderFullPage(`/tours/${slug}`, element);
    await assertNoSeriousViolations(container, `/tours/${slug}`);
  });
});
