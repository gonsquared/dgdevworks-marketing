import type { PortfolioDisclosureCopy } from "./types";

/**
 * Copy for PortfolioDisclosureModal. Single source of truth for the
 * sitewide, once-per-session notice that this travel site is a portfolio
 * build, not a live booking service.
 */
export const portfolioDisclosureCopy: PortfolioDisclosureCopy = {
  eyebrow: "Portfolio notice",
  heading: "This is a portfolio project",
  body:
    "Lakbay Kaagapay is a design and build showcase, not a licensed tour operator taking bookings. The destination guides are researched and accurate as of 2026, but the tours, prices and contact details are samples. Please don't send payments or personal travel documents through this site.",
  primaryCtaLabel: "Get in touch",
  secondaryCtaLabel: "Keep exploring",
  closeButtonAriaLabel: "Close portfolio notice",
};

export default portfolioDisclosureCopy;
