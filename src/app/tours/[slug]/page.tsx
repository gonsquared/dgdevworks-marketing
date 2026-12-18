import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/ui/BackLink";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { JsonLd } from "@/components/JsonLd";
import { ClosingBand } from "@/components/travel/ClosingBand";
import { formatPeso, getTourBySlug, tours } from "@/data/tours";
import { getDestinationBySlug } from "@/data/destinations";
import { QuickAnswers } from "@/components/QuickAnswers";
import { tourAnswers } from "@/lib/aeo";
import {
  breadcrumbJsonLd,
  buildMetadata,
  faqPageJsonLd,
  tourJsonLd,
  tourMetaDescription,
  webPageJsonLd,
} from "@/lib/seo";

interface TourPageParams {
  slug: string;
}

export function generateStaticParams(): TourPageParams[] {
  return tours.map((tour) => ({ slug: tour.slug }));
}

// Static export only supports the slugs enumerated above.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<TourPageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) {
    return buildMetadata({ title: "Tour not found", description: "This tour could not be found.", path: `/tours/${slug}` });
  }
  return buildMetadata({
    title: `${tour.title}: ${tour.days}-day tour`,
    description: tourMetaDescription(tour),
    image: { path: `/tours/${tour.slug}/opengraph-image`, alt: `${tour.title}, a ${tour.days}-day tour` },
    path: `/tours/${tour.slug}`,
  });
}

export default async function TourPage({ params }: { params: Promise<TourPageParams> }) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const tourDestinations = tour.destinationSlugs
    .map((destinationSlug) => getDestinationBySlug(destinationSlug))
    .filter((destination): destination is NonNullable<typeof destination> => Boolean(destination));

  const facts = [
    { label: "Length", value: `${tour.days} days, ${tour.nights} nights` },
    { label: "Pace", value: tour.pace },
    { label: "Group", value: tour.groupSize },
    { label: "Best months", value: tour.bestMonths },
    { label: "Starts", value: tour.startsIn },
    { label: "Ends", value: tour.endsIn },
  ];

  const answers = tourAnswers(tour);

  return (
    <>
      <JsonLd data={tourJsonLd(tour)} />
      <JsonLd data={faqPageJsonLd(answers)} />
      <JsonLd
        data={webPageJsonLd({
          name: `${tour.title}: ${tour.days}-day tour`,
          description: tourMetaDescription(tour),
          path: `/tours/${tour.slug}`,
          speakable: ["[data-speakable]"],
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Tours", path: "/tours" },
          { name: tour.title, path: `/tours/${tour.slug}` },
        ])}
      />

      <section className="relative isolate flex min-h-[64svh] items-end overflow-hidden bg-[#0a2e36]">
        <div className="absolute inset-0 -z-10">
          <Photo name={tour.photo} priority sizes="100vw" alt="" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a2e36] via-[#0a2e36]/50 to-transparent"
        />
        <Container className="pb-12 pt-32">
          <h1 className="heading-masthead max-w-[16ch] text-white">{tour.title}</h1>
          <p className="text-body-lead mt-5 text-white/90">{tour.tagline}</p>
        </Container>
      </section>

      <Section>
        <BackLink href="/tours" label="All tours" />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-body-lead text-text-secondary" data-speakable="">
              {tour.summary}
            </p>

            <h2 className="heading-h2 mt-14">Day by day</h2>
            <ol className="mt-8">
              {tour.itinerary.map((day, index) => (
                <li key={day.title} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-rule py-6">
                  <span className="font-heading text-text-tertiary text-lg font-bold leading-tight">
                    Day {index + 1}
                  </span>
                  <div>
                    <h3 className="heading-h4">{day.title}</h3>
                    <p className="text-body text-text-secondary mt-1.5">{day.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            {tour.note && (
              <div className="mt-10 callout-tip rounded-xl px-6 py-5">
                <h2 className="heading-h4">Why it&apos;s not on the list</h2>
                <p className="text-body text-text-secondary mt-2">{tour.note}</p>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Tour summary">
            <div className="rounded-2xl border border-border bg-surface p-6 lg:sticky lg:top-24">
              <p className="text-small text-text-tertiary">From, per person, twin sharing</p>
              <p className="font-heading mt-1 text-5xl font-extrabold leading-none">{formatPeso(tour.priceFromPhp)}</p>
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-rule pt-5">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-small text-text-tertiary">{fact.label}</dt>
                    <dd className="text-ui mt-1">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <Button href={`/contact?trip=${tour.slug}`} size="lg" className="mt-6 w-full">
                Ask about dates
              </Button>
              <p className="text-small text-text-tertiary mt-3">Free to ask. 30% deposit only once you approve the plan.</p>
            </div>
          </aside>
        </div>
      </Section>

      <Section rule="top" aria-labelledby="included-heading">
        <h2 id="included-heading" className="sr-only">
          What&apos;s included
        </h2>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="heading-h3">Included</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {tour.includes.map((item) => (
                <li key={item} className="text-body flex gap-3">
                  <span aria-hidden="true" className="text-accent mt-0.5 font-bold">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="heading-h3">Not included</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {tour.excludes.map((item) => (
                <li key={item} className="text-body text-text-secondary flex gap-3">
                  <span aria-hidden="true" className="text-text-tertiary mt-0.5">
                    ×
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <QuickAnswers
        items={answers}
        heading="Before you book"
        intro={`Price, length, timing and fit for ${tour.title}, in one place.`}
      />

      <Section rule="top" size="tight" aria-labelledby="guides-heading">
        <h2 id="guides-heading" className="heading-h3">
          Read the destination {tourDestinations.length > 1 ? "guides" : "guide"}
        </h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {tourDestinations.map((destination) => (
            <li key={destination.slug}>
              <Link
                href={`/destinations/${destination.slug}`}
                className="text-ui inline-flex rounded-full border border-border-strong px-4 py-2 hover:border-accent hover:text-accent"
              >
                {destination.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingBand
        heading="Want this tour on your own dates?"
        subheading="Every tour can run privately. Tell us when, how many of you, and anything you'd add or skip."
        photo={tour.photo}
      />
    </>
  );
}
