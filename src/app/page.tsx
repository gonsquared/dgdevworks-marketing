import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { HomeHero } from "@/components/travel/HomeHero";
import { RouteBoard } from "@/components/travel/RouteBoard";
import { DestinationMosaic } from "@/components/travel/DestinationMosaic";
import { TourRow } from "@/components/travel/TourRow";
import { SeasonStrip } from "@/components/travel/SeasonStrip";
import { ClosingBand } from "@/components/travel/ClosingBand";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";
import type { TourSlug } from "@/data/types";
import { JsonLd } from "@/components/JsonLd";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { business } from "@/data/business";
import { brandBrief } from "@/data/brandBrief";
import { formatPeso } from "@/data/tours";
import { brandFaq, catalogueRange } from "@/lib/aeo";
import { buildMetadata, faqPageJsonLd, webPageJsonLd } from "@/lib/seo";

const HOME_TITLE = "Philippine island tours with local guides";
const HOME_DESCRIPTION =
  "Small-group and private Philippine tours with local guides: El Nido, Coron, Siargao, Bohol, the Cordillera and Batanes. Prices in pesos, every fee included.";

export const metadata: Metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "",
});

const FEATURED_TOURS: TourSlug[] = [
  "palawan-island-trail",
  "siargao-salt-and-swell",
  "cordillera-terraces-trek",
  "bohol-hills-and-tarsiers",
];

const PROMISES = [
  {
    title: "Every peso on the page",
    body: "Our prices include the eco-fees, lagoon fees, terminal fees and boat permits that usually surprise people at the pier. If it's not on the 'excludes' list, you won't pay for it again.",
  },
  {
    title: "A local beside you",
    body: "Kaagapay means the one who walks beside you. Each tour day is led by a guide from that island or province: the boatman's nephew, not a script.",
  },
  {
    title: "Timing over hurry",
    body: "We leave earlier, run loops backwards, and plan around tides, so you reach Big Lagoon and Kayangan before the convoy does.",
  },
  {
    title: "We skip what harms",
    body: "No wildlife feeding, no handled tarsiers, no reef-trampling. Where a famous stop does damage, we tell you why and offer a better one.",
  },
];

export default function HomePage() {
  const featuredTours = FEATURED_TOURS.flatMap((slug) => tours.filter((tour) => tour.slug === slug));
  const faqItems = brandFaq();
  const { minPrice, minDays, maxDays } = catalogueRange();
  const facts = [
    { label: "Destinations", value: `${destinations.length} across the archipelago` },
    { label: "Tours", value: `${tours.length} itineraries, ${minDays} to ${maxDays} days` },
    { label: "Prices from", value: `${formatPeso(minPrice)} per person, fees included` },
    { label: "Group size", value: "Up to 12, or private" },
    { label: "Based in", value: business.baseCity },
  ];

  return (
    <>
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <JsonLd
        data={webPageJsonLd({
          name: `${business.brandName} | ${HOME_TITLE}`,
          description: HOME_DESCRIPTION,
          path: "",
          speakable: ["[data-speakable]"],
        })}
      />

      <HomeHero />

      <Section size="tight">
        <RouteBoard />
        <p className="text-body text-text-secondary mt-5">
          Ten destinations, from the rice terraces of the far north to Siargao&apos;s surf in the south.
          Tap a stop to read its guide.
        </p>
      </Section>

      <Section rule="top" aria-labelledby="glance-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="glance-heading" className="heading-h2">
              {business.brandName} at a glance
            </h2>
            <p className="text-body-lead text-text-secondary mt-6" data-speakable="">
              {brandBrief.elevatorPitch}
            </p>
            <p className="text-body text-text-secondary mt-4" data-speakable="">
              {brandBrief.nameStory}
            </p>
          </div>
          <dl className="grid gap-x-8 gap-y-5 self-end sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-rule pt-3">
                <dt className="text-small text-text-tertiary">{fact.label}</dt>
                <dd className="text-ui mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section aria-labelledby="destinations-heading">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 id="destinations-heading" className="heading-h2 max-w-xl">
            Ten places we&apos;d send our own family
          </h2>
          <Link href="/destinations" className="text-ui text-accent hover:text-accent-hover">
            All destination guides
          </Link>
        </div>
        <div className="mt-10">
          <DestinationMosaic destinations={destinations} />
        </div>
      </Section>

      <Section rule="top" aria-labelledby="tours-heading">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="tours-heading" className="heading-h2">
              Tours people come back for
            </h2>
            <p className="text-body text-text-secondary mt-4">
              Every tour runs as a small group of up to 12, or privately on your dates. Prices are per
              person, twin sharing, with all fees in.
            </p>
            <Link href="/tours" className="text-ui text-accent mt-6 inline-block hover:text-accent-hover">
              See all nine tours
            </Link>
          </div>
          <div className="lg:col-span-8">
            {featuredTours.map((tour) => (
              <TourRow key={tour.slug} tour={tour} />
            ))}
          </div>
        </div>
      </Section>

      <Section rule="top" className="bg-surface" aria-labelledby="when-heading">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="when-heading" className="heading-h2 lg:col-span-6">
            When to go
          </h2>
          <p className="text-body text-text-secondary lg:col-span-6">
            Two monsoons run the Philippine calendar. The cool amihan brings the dry season from November,
            and the wet habagat arrives around June. Island-hopping is best from March to May, and
            festivals fill January.
          </p>
        </div>
        <div className="mt-10">
          <SeasonStrip />
        </div>
        <Link href="/travel-guide#when-to-go" className="text-ui text-accent mt-8 inline-block hover:text-accent-hover">
          Plan by month, festivals included
        </Link>
      </Section>

      <Section aria-labelledby="promise-heading">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <Photo name="cordillera" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 id="promise-heading" className="heading-h2 max-w-lg">
              How we travel
            </h2>
            <dl className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {PROMISES.map((promise) => (
                <div key={promise.title} className="border-t-2 border-accent pt-4">
                  <dt className="heading-h4">{promise.title}</dt>
                  <dd className="text-body text-text-secondary mt-2">{promise.body}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="text-ui text-accent mt-10 inline-block hover:text-accent-hover">
              Why we&apos;re called Lakbay Kaagapay
            </Link>
          </div>
        </div>
      </Section>

      <Section rule="top" aria-labelledby="brand-faq-heading">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="brand-faq-heading" className="heading-h2 lg:col-span-4">
            {business.brandName}, in brief
          </h2>
          <FAQAccordion items={faqItems} className="lg:col-span-7 lg:col-start-6" />
        </div>
      </Section>

      <ClosingBand />
    </>
  );
}
