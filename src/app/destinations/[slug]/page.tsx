import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/ui/BackLink";
import { Container, Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { JsonLd } from "@/components/JsonLd";
import { TourRow } from "@/components/travel/TourRow";
import { ClosingBand } from "@/components/travel/ClosingBand";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { getToursForDestination } from "@/data/tours";
import { photos } from "@/data/photos";
import { QuickAnswers } from "@/components/QuickAnswers";
import { destinationAnswers } from "@/lib/aeo";
import { breadcrumbJsonLd, buildMetadata, destinationJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/seo";

interface DestinationPageParams {
  slug: string;
}

export function generateStaticParams(): DestinationPageParams[] {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

// Static export only supports the slugs enumerated above.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<DestinationPageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    return buildMetadata({
      title: "Destination not found",
      description: "This destination could not be found.",
      path: `/destinations/${slug}`,
    });
  }
  return buildMetadata({
    title: `${destination.name} travel guide`,
    description: `${destination.tagline} When to go, how to get there, fees and what not to miss in ${destination.name}.`,
    path: `/destinations/${destination.slug}`,
    image: { path: `/destinations/${destination.slug}/opengraph-image`, alt: `${destination.name} travel guide` },
  });
}

export default async function DestinationPage({ params }: { params: Promise<DestinationPageParams> }) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const relatedTours = getToursForDestination(destination.slug);
  const neighbours = destinations.filter(
    (other) => other.islandGroup === destination.islandGroup && other.slug !== destination.slug
  );
  const featurePhoto = destination.secondaryPhoto ?? destination.photo;
  const answers = destinationAnswers(destination);

  return (
    <>
      <JsonLd data={destinationJsonLd(destination)} />
      <JsonLd data={faqPageJsonLd(answers)} />
      <JsonLd
        data={webPageJsonLd({
          name: `${destination.name} travel guide`,
          description: destination.tagline,
          path: `/destinations/${destination.slug}`,
          speakable: ["[data-speakable]"],
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Destinations", path: "/destinations" },
          { name: destination.name, path: `/destinations/${destination.slug}` },
        ])}
      />

      <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden bg-[#0a2e36]">
        <div className="absolute inset-0 -z-10">
          <Photo name={destination.photo} priority sizes="100vw" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a2e36] via-[#0a2e36]/45 to-transparent"
        />
        <Container className="pb-12 pt-32">
          <p className="text-ui text-white/85">
            {destination.area}, {destination.islandGroup}
          </p>
          <h1 className="heading-masthead mt-2 text-white">{destination.name}</h1>
          <p className="text-body-lead mt-5 text-white/90">{destination.tagline}</p>
        </Container>
      </section>

      <Section>
        <BackLink href="/destinations" label="All destinations" />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {destination.intro.map((paragraph, index) => (
              <p
                key={index}
                className="text-body-lead text-text-secondary mb-6 last:mb-0"
                data-speakable={index === 0 ? "" : undefined}
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-10 callout-tip rounded-xl px-6 py-5">
              <h2 className="heading-h4">Local tip</h2>
              <p className="text-body text-text-secondary mt-2">{destination.localTip}</p>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label={`${destination.name} at a glance`}>
            <dl className="flex flex-col gap-7">
              <div>
                <dt className="heading-h4">Best time to go</dt>
                <dd className="text-body text-text-secondary mt-2">{destination.bestTime}</dd>
              </div>
              <div>
                <dt className="heading-h4">Getting there</dt>
                <dd className="text-body text-text-secondary mt-2">{destination.gettingThere}</dd>
              </div>
              <div>
                <dt className="heading-h4">Fees to expect</dt>
                <dd className="mt-3">
                  <table className="w-full text-left">
                    <caption className="sr-only">Approximate visitor fees in {destination.name}</caption>
                    <tbody>
                      {destination.fees.map((fee) => (
                        <tr key={fee.label} className="border-t border-rule">
                          <th scope="row" className="text-small py-2.5 pr-4 font-medium text-text-secondary">
                            {fee.label}
                          </th>
                          <td className="text-ui py-2.5 text-right whitespace-nowrap">{fee.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="text-small text-text-tertiary mt-3">
                    Approximate, as of 2026. Local governments update fees often. Our tours include them.
                  </p>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>

      <Section rule="top" aria-labelledby="highlights-heading">
        <h2 id="highlights-heading" className="heading-h2">
          Don&apos;t miss
        </h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {destination.highlights.map((highlight) => (
              <div key={highlight.name}>
                <dt className="heading-h4">{highlight.name}</dt>
                <dd className="text-body text-text-secondary mt-2">{highlight.detail}</dd>
              </div>
            ))}
          </dl>
          <figure className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <Photo name={featurePhoto} alt="" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
            <figcaption className="text-small text-text-tertiary mt-3">{photos[featurePhoto].alt}</figcaption>
          </figure>
        </div>
      </Section>

      <QuickAnswers
        items={answers}
        heading={`${destination.name}: quick answers`}
        intro={`The questions travellers ask most about ${destination.name}, answered by our trip planners.`}
      />

      {relatedTours.length > 0 && (
        <Section rule="top" aria-labelledby="tours-heading">
          <h2 id="tours-heading" className="heading-h2">
            Tours that go here
          </h2>
          <div className="mt-8">
            {relatedTours.map((tour) => (
              <TourRow key={tour.slug} tour={tour} />
            ))}
          </div>
        </Section>
      )}

      {neighbours.length > 0 && (
        <Section rule="top" size="tight" aria-labelledby="nearby-heading">
          <h2 id="nearby-heading" className="heading-h3">
            Also in {destination.islandGroup}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {neighbours.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/destinations/${other.slug}`}
                  className="text-ui inline-flex rounded-full border border-border-strong px-4 py-2 hover:border-accent hover:text-accent"
                >
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <ClosingBand
        heading={`Ready for ${destination.name}?`}
        subheading="Tell us your dates and who's coming. We'll send a day-by-day plan with every fee included, and you pay nothing until you're happy with it."
        photo={destination.photo}
      />
    </>
  );
}
