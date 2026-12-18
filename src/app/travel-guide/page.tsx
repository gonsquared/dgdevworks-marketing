import type { Metadata } from "next";
import clsx from "clsx";
import { Section } from "@/components/ui/Section";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { seasonFill } from "@/components/travel/SeasonStrip";
import { ClosingBand } from "@/components/travel/ClosingBand";
import { months, seasonLabels } from "@/data/seasons";
import { guideSections } from "@/data/travelGuide";
import { travelFaq } from "@/data/faq";
import { formatReviewedDate } from "@/data/brandBrief";
import { buildMetadata, faqPageJsonLd, webPageJsonLd } from "@/lib/seo";

const GUIDE_TITLE = "Philippines travel guide";
const GUIDE_DESCRIPTION =
  "Before a Philippine trip: visa-free entry and eTravel, cash and cards, getting between islands, the best month for each region, and festivals.";

export const metadata: Metadata = buildMetadata({
  title: GUIDE_TITLE,
  description: GUIDE_DESCRIPTION,
  path: "/travel-guide",
});

export default function TravelGuidePage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(travelFaq)} />
      <JsonLd
        data={webPageJsonLd({
          name: GUIDE_TITLE,
          description: GUIDE_DESCRIPTION,
          path: "/travel-guide",
          speakable: ["[data-speakable]"],
        })}
      />

      <Section size="loose" rule="bottom">
        <h1 className="heading-display max-w-3xl">The practical bits, sorted</h1>
        <p className="text-body-lead text-text-secondary mt-6" data-speakable="">
          Entry rules, money, monsoons and manners. Here&apos;s what we tell every traveller before they
          land, whether it&apos;s their first trip or they&apos;re a balikbayan coming home.
        </p>
        <p className="text-small text-text-tertiary mt-4">Last reviewed {formatReviewedDate()}</p>
        <nav aria-label="On this page" className="mt-10">
          <ul className="flex flex-wrap gap-3">
            {[{ id: "when-to-go", title: "When to go" }, ...guideSections, { id: "faq", title: "Questions" }].map(
              (item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-ui inline-flex rounded-full border border-border-strong px-4 py-2 hover:border-accent hover:text-accent"
                  >
                    {item.title}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
      </Section>

      <Section id="when-to-go" rule="bottom" className="scroll-mt-16" aria-labelledby="when-heading">
        <h2 id="when-heading" className="heading-h2">
          When to go, month by month
        </h2>
        <p className="text-body text-text-secondary mt-4">
          {seasonLabels["cool-dry"].summary} {seasonLabels["hot-dry"].summary} {seasonLabels.wet.summary}
        </p>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left">
            <caption className="sr-only">Weather and festivals by month</caption>
            <thead>
              <tr className="text-small text-text-tertiary">
                <th scope="col" className="pb-3 pr-4 font-medium">
                  Month
                </th>
                <th scope="col" className="pb-3 pr-4 font-medium">
                  Season
                </th>
                <th scope="col" className="pb-3 pr-4 font-medium">
                  What it&apos;s like
                </th>
                <th scope="col" className="pb-3 font-medium">
                  Worth planning around
                </th>
              </tr>
            </thead>
            <tbody>
              {months.map((month) => (
                <tr key={month.month} className="border-t border-rule align-top">
                  <th scope="row" className="font-heading py-4 pr-4 text-xl font-bold">
                    {month.month}
                  </th>
                  <td className="py-4 pr-4">
                    <span
                      className={clsx(
                        "text-small inline-flex rounded-full px-2.5 py-1 whitespace-nowrap",
                        seasonFill[month.season]
                      )}
                    >
                      {seasonLabels[month.season].name}
                    </span>
                  </td>
                  <td className="text-body text-text-secondary py-4 pr-4">{month.weather}</td>
                  <td className="text-body text-text-secondary py-4">{month.event ?? "None in particular"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {guideSections.map((section) => (
        <Section
          key={section.id}
          id={section.id}
          rule="bottom"
          className="scroll-mt-16"
          aria-labelledby={`${section.id}-heading`}
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id={`${section.id}-heading`} className="heading-h2 lg:col-span-4">
              {section.title}
            </h2>
            <ul className="flex flex-col gap-5 lg:col-span-7 lg:col-start-6">
              {section.points.map((point, index) => (
                <li key={index} className="text-body text-text-secondary border-l-2 border-accent pl-5">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ))}

      <Section id="faq" className="scroll-mt-16" aria-labelledby="faq-heading">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="faq-heading" className="heading-h2 lg:col-span-4">
            Questions we get every week
          </h2>
          <FAQAccordion items={travelFaq} className="lg:col-span-7 lg:col-start-6" />
        </div>
      </Section>

      <ClosingBand photo="sagada" />
    </>
  );
}
