import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { TourRow } from "@/components/travel/TourRow";
import { ClosingBand } from "@/components/travel/ClosingBand";
import { tours } from "@/data/tours";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Philippine tours, small-group and private",
  description:
    "Nine small-group and private Philippine tours, from 3-day island escapes to a 7-day El Nido to Coron sea trail. Prices in pesos, every fee included.",
  path: "/tours",
});

export default function ToursPage() {
  const sorted = [...tours].sort((a, b) => b.days - a.days);

  return (
    <>
      <Section size="loose" rule="bottom">
        <h1 className="heading-display max-w-3xl">Tours, from a long weekend to a week at sea</h1>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <p className="text-body-lead text-text-secondary lg:col-span-7">
            Each tour runs as a small group of 8 to 12, or privately on your dates. Every itinerary can be
            stretched, shortened or joined to another.
          </p>
          <dl className="grid grid-cols-2 gap-6 border-t border-rule pt-5 lg:col-span-4 lg:col-start-9">
            <div>
              <dt className="text-small text-text-tertiary">Prices are</dt>
              <dd className="text-ui mt-1">Per person, twin sharing</dd>
            </div>
            <div>
              <dt className="text-small text-text-tertiary">Always included</dt>
              <dd className="text-ui mt-1">Fees, guides, transfers</dd>
            </div>
            <div>
              <dt className="text-small text-text-tertiary">Not included</dt>
              <dd className="text-ui mt-1">Flights and insurance</dd>
            </div>
            <div>
              <dt className="text-small text-text-tertiary">Deposit</dt>
              <dd className="text-ui mt-1">30% once you approve</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section>
        <h2 className="sr-only">All tours, longest first</h2>
        {sorted.map((tour) => (
          <TourRow key={tour.slug} tour={tour} />
        ))}
      </Section>

      <ClosingBand
        heading="Don't see your trip? We'll build it."
        subheading="Honeymoon in Coron, a family week in Bohol, a dive trip around Moalboal: send us the idea and your dates and we'll send back a plan."
        photo="coron"
      />
    </>
  );
}
