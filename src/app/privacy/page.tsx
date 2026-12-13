import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { business } from "@/data/business";
import { getGaId } from "@/lib/env";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { DISMISSED_KEY as DISCLOSURE_STORAGE_KEY } from "@/components/layout/PortfolioDisclosureModal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy policy",
  description:
    "What Lakbay Kaagapay collects (almost nothing), what stays in your browser, and who else handles your visit.",
  path: "/privacy",
});

const LAST_UPDATED = "14 December 2026";

/**
 * Privacy policy. Describes what the static site actually does: the enquiry
 * form sends nothing, two browser-storage keys, optional Google Analytics
 * (read from the same env var the root layout uses), and Vercel hosting.
 */
export default function PrivacyPage() {
  const analyticsEnabled = getGaId() !== "";

  return (
    <Section size="loose">
      <div className="max-w-3xl">
        <h1 className="heading-display">Privacy policy</h1>
        <p className="text-small text-text-tertiary mt-4">Last updated {LAST_UPDATED}</p>
        <p className="text-body-lead text-text-secondary mt-5">
          {business.brandName} is a portfolio project, not a real tour operator. This page explains
          what happens to your information when you visit. The short version: we don&apos;t collect it.
        </p>

        <div className="mt-12 flex flex-col gap-10">
          <section aria-labelledby="form-heading">
            <h2 id="form-heading" className="heading-h3">
              The trip enquiry form
            </h2>
            <p className="text-body text-text-secondary mt-3">
              The form on the{" "}
              <Link href="/contact" className="text-accent underline hover:text-accent-hover">
                contact page
              </Link>{" "}
              is a demonstration. When you press &ldquo;Send my enquiry&rdquo;, your name, email and
              message are checked in your browser and then cleared. Nothing is sent to us or anyone
              else, and nothing is saved.
            </p>
          </section>

          <section aria-labelledby="storage-heading">
            <h2 id="storage-heading" className="heading-h3">
              What&apos;s stored in your browser
            </h2>
            <p className="text-body text-text-secondary mt-3">
              We don&apos;t set cookies. The site keeps two small settings in your own browser, and
              they never leave your device:
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              <li className="text-body text-text-secondary border-l-2 border-accent pl-5">
                <code className="text-ui">{THEME_STORAGE_KEY}</code> (local storage) remembers whether you
                chose the light or dark theme. It stays until you clear your browser data.
              </li>
              <li className="text-body text-text-secondary border-l-2 border-accent pl-5">
                <code className="text-ui">{DISCLOSURE_STORAGE_KEY}</code> (session storage) remembers that
                you closed the portfolio notice. It&apos;s deleted when you close the tab.
              </li>
            </ul>
          </section>

          <section aria-labelledby="analytics-heading">
            <h2 id="analytics-heading" className="heading-h3">
              Analytics
            </h2>
            {analyticsEnabled ? (
              <p className="text-body text-text-secondary mt-3">
                We use Google Analytics to count visits and see which pages are read. Google sets
                cookies and receives your IP address, browser details and the pages you view. We
                don&apos;t send it your name, email or anything you type. You can block it with
                Google&apos;s{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline hover:text-accent-hover"
                >
                  opt-out browser add-on
                  <span className="sr-only"> (opens in new tab)</span>
                </a>{" "}
                or any content blocker. See{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline hover:text-accent-hover"
                >
                  Google&apos;s privacy policy
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
                .
              </p>
            ) : (
              <p className="text-body text-text-secondary mt-3">
                This site doesn&apos;t use analytics or tracking scripts.
              </p>
            )}
          </section>

          <section aria-labelledby="hosting-heading">
            <h2 id="hosting-heading" className="heading-h3">
              Hosting
            </h2>
            <p className="text-body text-text-secondary mt-3">
              The site is hosted by Vercel. Like any web host, Vercel processes your IP address and
              browser details to deliver pages and protect against abuse, and may keep them briefly in
              server logs. See{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline hover:text-accent-hover"
              >
                Vercel&apos;s privacy policy
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              . Fonts and photos are served from this site, so loading a page doesn&apos;t contact
              any other company.
            </p>
          </section>

          <section aria-labelledby="links-heading">
            <h2 id="links-heading" className="heading-h3">
              Links to other sites
            </h2>
            <p className="text-body text-text-secondary mt-3">
              Some links go to other sites, such as Wikimedia Commons from the{" "}
              <Link href="/credits" className="text-accent underline hover:text-accent-hover">
                photo credits
              </Link>{" "}
              and our Facebook and Instagram pages. Those sites have their own privacy policies.
            </p>
          </section>

          <section aria-labelledby="rights-heading">
            <h2 id="rights-heading" className="heading-h3">
              Your rights
            </h2>
            <p className="text-body text-text-secondary mt-3">
              Under the Philippine Data Privacy Act of 2012 and similar laws, you can ask what personal
              data we hold about you and have it corrected or deleted. Because the site doesn&apos;t
              collect any, there is nothing to hand over or delete. To clear the two browser settings
              above, clear this site&apos;s data in your browser.
            </p>
          </section>

          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="heading-h3">
              Changes and questions
            </h2>
            <p className="text-body text-text-secondary mt-3">
              If what the site does changes, this page will change with it and show a new date at the
              top. Questions can go to{" "}
              <a href={`mailto:${business.contactEmail}`} className="text-accent underline hover:text-accent-hover">
                {business.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </Section>
  );
}
