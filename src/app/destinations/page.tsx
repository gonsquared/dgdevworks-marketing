import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { ClosingBand } from "@/components/travel/ClosingBand";
import { destinations } from "@/data/destinations";
import type { IslandGroup } from "@/data/types";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Destinations",
  description:
    "Guides to ten Philippine destinations: what to see, when to go, how to get there and what it costs, from El Nido and Siargao to Batanes and the Cordillera rice terraces.",
  path: "/destinations",
});

const GROUPS: { name: IslandGroup; blurb: string }[] = [
  { name: "Palawan", blurb: "Limestone, lagoons and the clearest water in the country." },
  { name: "Visayas", blurb: "The island-hopping heartland: beaches, reefs, waterfalls and festivals." },
  { name: "Mindanao", blurb: "The south: surf, mangroves and island-time living." },
  { name: "Luzon", blurb: "The north: mountains, rice terraces, colonial towns and the country's far edge." },
];

export default function DestinationsPage() {
  return (
    <>
      <Section size="loose" rule="bottom">
        <h1 className="heading-display max-w-3xl">Where the Philippines takes your breath away</h1>
        <p className="text-body-lead text-text-secondary mt-6">
          Ten destinations, each with honest notes on when to go, how to get there and what the fees
          really are. Pick one, or let us string a few together.
        </p>
      </Section>

      {GROUPS.map((group) => {
        const items = destinations.filter((destination) => destination.islandGroup === group.name);
        if (items.length === 0) return null;
        return (
          <Section key={group.name} rule="bottom" aria-labelledby={`group-${group.name}`}>
            <div className="grid gap-4 md:grid-cols-12 md:items-end">
              <h2 id={`group-${group.name}`} className="heading-h2 md:col-span-5">
                {group.name}
              </h2>
              <p className="text-body text-text-secondary md:col-span-7">{group.blurb}</p>
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((destination) => (
                <li key={destination.slug}>
                  <Link href={`/destinations/${destination.slug}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-surface-sunken">
                      <Photo
                        name={destination.photo}
                        alt=""
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="text-small text-text-tertiary mt-4">{destination.area}</p>
                    <h3 className="heading-h3 mt-1 group-hover:text-accent">{destination.name}</h3>
                    <p className="text-body text-text-secondary mt-2">{destination.tagline}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        );
      })}

      <ClosingBand
        heading="Can't choose? Most people pair two."
        subheading="Palawan and Siargao, Bohol and Cebu, or the terraces and Vigan in the north. Tell us how many days you have and we'll suggest the combination that fits."
        photo="sabtang"
      />
    </>
  );
}
