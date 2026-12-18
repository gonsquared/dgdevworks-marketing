import { business } from "./business";

/**
 * Privacy policy content: the single source of truth for the policy rendered
 * in PrivacyPolicyModal (opened from the footer, the contact page, or via the
 * #privacy URL hash).
 *
 * Structure follows the disclosures GDPR Art. 13 asks for (who is
 * responsible, what is collected and why, recipients, transfers, retention,
 * rights, complaints) and the CalOPPA posting requirements (third parties,
 * Do Not Track, how changes are communicated, effective date), plus the
 * Philippine Data Privacy Act of 2012 (RA 10173) transparency principle.
 *
 * Keep this accurate to what the site actually does. Today the enquiry form
 * is a demo that sends nothing. If an integration is added (a form backend,
 * analytics, a newsletter), update the relevant section AND bump
 * PRIVACY_LAST_UPDATED.
 */

/** ISO date (YYYY-MM-DD). Bump whenever the policy content materially changes. */
export const PRIVACY_LAST_UPDATED = "2026-12-18";

/** URL hash that opens the privacy policy modal from anywhere, e.g. "/#privacy". */
export const PRIVACY_HASH = "privacy";

export interface PrivacySection {
  id: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
  /** Paragraphs rendered after the list. */
  after?: string[];
}

export interface PrivacyPolicyOptions {
  /** True when Google Analytics is enabled for this build (NEXT_PUBLIC_GA_ID set). */
  analyticsEnabled: boolean;
}

/** Full policy sections, in display order. */
export function getPrivacySections({ analyticsEnabled }: PrivacyPolicyOptions): PrivacySection[] {
  const email = business.contactEmail;

  return [
    {
      id: "who-we-are",
      heading: "Who is responsible for your data",
      paragraphs: [
        `${business.brandName} is a portfolio project presented as a Philippine travel company. It isn't a licensed tour operator and doesn't take bookings.`,
        `For any privacy question or request, email ${email}.`,
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect",
      paragraphs: ["Almost nothing. Specifically:"],
      items: [
        "Trip enquiry form: nothing. The form is a demonstration. What you type is checked in your browser and then cleared. It isn't sent to us or anyone else, and it isn't saved.",
        "Email: if you email us directly, we receive your email address and whatever you include in the message.",
        "Server logs: the hosting provider automatically processes standard request data (IP address, browser user agent, pages requested, timestamps) to deliver the site and protect it from abuse.",
        ...(analyticsEnabled
          ? [
              "Analytics: Google Analytics sets cookies and collects usage data (pages visited, approximate location, device and browser type) so we can see how the site is used.",
            ]
          : []),
      ],
      after: [
        "Your browser also stores two small preferences locally: your light or dark theme choice (localStorage) and whether you've closed the portfolio notice in this session (sessionStorage). These never leave your device.",
      ],
    },
    {
      id: "how-we-use-it",
      heading: "How and why we use it",
      paragraphs: [
        "If you email us, we use your message only to reply. Server logs are used only to run and secure the site. We don't use anything for marketing, we don't add you to a mailing list, and we don't profile you.",
        ...(analyticsEnabled
          ? [
              "Analytics data is used only in aggregate to improve the site. You can block analytics cookies in your browser or with Google's opt-out browser add-on.",
            ]
          : []),
      ],
    },
    {
      id: "who-we-share-it-with",
      heading: "Who we share it with",
      paragraphs: [
        "We don't sell or rent personal information. These providers process data to run the site:",
      ],
      items: [
        "Vercel (Vercel Inc., United States): hosts the website and processes server logs.",
        "Our email provider: stores email conversations if you write to us.",
        ...(analyticsEnabled ? ["Google (Google LLC, United States): provides Google Analytics."] : []),
      ],
      after: [
        "Fonts and photos are served from this site itself, so loading a page doesn't contact any other company. The \"Get in touch\" buttons go to the portfolio author's own website, and the photo credits link to Wikimedia Commons and Creative Commons. Each of those sites has its own privacy policy.",
      ],
    },
    {
      id: "international-transfers",
      heading: "International transfers",
      paragraphs: [
        "The site is run from the Philippines, and the hosting provider processes request data in the United States and other countries. We rely on its contractual safeguards and security program.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      items: [
        "Enquiry form entries: never stored, so there's nothing to keep.",
        "Emails: kept only as long as needed to reply, and deleted on request.",
        "Server logs: kept by the hosting provider for its standard, short retention period.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      paragraphs: [
        "Depending on where you live (for example under the Philippine Data Privacy Act, the GDPR, UK GDPR, or California law), you have the right to:",
      ],
      items: [
        "be told what personal information we hold about you and get a copy of it;",
        "have inaccurate information corrected;",
        "have your information deleted;",
        "object to or restrict how we use it;",
        "withdraw any consent you've given, without affecting earlier processing.",
      ],
      after: [
        `To make a request, email ${email}. We'll respond within 30 days.`,
        "You can also complain to a data protection authority: in the Philippines, the National Privacy Commission (privacy.gov.ph); in the EU/EEA, your local supervisory authority; in the UK, the Information Commissioner's Office.",
      ],
    },
    {
      id: "do-not-track",
      heading: "Do Not Track and cookies",
      paragraphs: analyticsEnabled
        ? [
            "Browsers don't share a standard for \"Do Not Track\" signals, so this site doesn't respond to them. The only cookies set are Google Analytics cookies, which you can block without breaking the site.",
          ]
        : [
            "This site sets no cookies and doesn't track you across other sites. Because there's no tracking to switch off, it doesn't change behaviour in response to \"Do Not Track\" signals.",
          ],
    },
    {
      id: "children",
      heading: "Children",
      paragraphs: [
        "The site isn't directed at children under 16, and we don't knowingly collect their information. If you believe a child has emailed us personal information, tell us and we'll delete it.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      paragraphs: [
        "If what the site does with personal information changes, we'll update this policy and the \"Last updated\" date at the top.",
      ],
    },
  ];
}

/** Human-readable form of PRIVACY_LAST_UPDATED, e.g. "14 December 2026". */
export function formatPrivacyDate(iso: string = PRIVACY_LAST_UPDATED): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
