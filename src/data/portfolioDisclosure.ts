import type { PortfolioDisclosureCopy } from "./types";

/**
 * The portfolio author's real contact section. This travel site's own
 * /contact page is a demo form that sends nothing, so the navbar's
 * "Get in touch" button and the portfolio notice's CTA both go here, in a
 * new tab so the travel site stays open.
 * Any outbound host added here must also be named in the privacy policy
 * (enforced by tests/unit/data/privacy.test.ts).
 */
export const PORTFOLIO_CONTACT_URL = "https://www.dgdevworks.com/#contact";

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
  primaryCtaHref: PORTFOLIO_CONTACT_URL,
  secondaryCtaLabel: "Keep exploring",
  closeButtonAriaLabel: "Close portfolio notice",
};

export default portfolioDisclosureCopy;
