import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { licenseUrls, photos } from "@/data/photos";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Photo credits",
  description: "Attribution for the Creative Commons photographs used on Lakbay Kaagapay.",
  path: "/credits",
});

/** Attribution page required by the CC BY and CC BY-SA licenses of the site's photography. */
export default function CreditsPage() {
  return (
    <Section size="loose">
      <h1 className="heading-display">Photo credits</h1>
      <p className="text-body-lead text-text-secondary mt-5">
        Every photograph on this site comes from Wikimedia Commons and is used under the license shown.
        Images were resized for the web. Thank you to the photographers.
      </p>
      <ul className="mt-12 border-b border-rule">
        {Object.entries(photos).map(([key, photo]) => (
          <li key={key} className="grid gap-1 border-t border-rule py-5 md:grid-cols-12 md:gap-6">
            <a
              href={photo.credit.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ui text-accent hover:text-accent-hover md:col-span-6"
            >
              {photo.credit.title}
              <span className="sr-only"> (opens Wikimedia Commons in a new tab)</span>
            </a>
            <span className="text-body text-text-secondary md:col-span-4">{photo.credit.author}</span>
            <a
              href={licenseUrls[photo.credit.license]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small text-text-tertiary underline underline-offset-2 hover:text-accent-hover md:col-span-2 md:text-right"
            >
              {photo.credit.license}
              <span className="sr-only"> license (opens Creative Commons in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
