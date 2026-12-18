import { getSiteUrl } from "./env";
import { business } from "@/data/business";
import { brandBrief, formatReviewedDate } from "@/data/brandBrief";
import { destinations } from "@/data/destinations";
import { guideSections } from "@/data/travelGuide";
import { portfolioDisclosureCopy } from "@/data/portfolioDisclosure";
import { formatPeso, getToursForDestination, tours } from "@/data/tours";
import type { Destination, FAQItem, IslandGroup, Tour, TourPace } from "@/data/types";

/**
 * Answer Engine Optimization (AEO): question-and-answer copy generated from
 * the typed content in src/data, so every answer an engine can quote is the
 * same text a visitor reads on the page and the same text in the FAQPage
 * JSON-LD. Each answer opens with the direct answer, then the supporting
 * detail.
 */

/** "A, B and C" */
export function joinWithAnd(items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function pluralise(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/**
 * Answer-engine and AI-assistant crawlers, welcomed by name. The `*` rule
 * already allows them, but a named group is an explicit opt-in that
 * survives a future tightening of `*`, and makes the AEO intent auditable.
 */
export const ANSWER_ENGINE_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
];

/** Lowest and highest "from" prices and tour lengths across the catalogue. */
export function catalogueRange() {
  const prices = tours.map((tour) => tour.priceFromPhp);
  const days = tours.map((tour) => tour.days);
  return {
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
    minDays: Math.min(...days),
    maxDays: Math.max(...days),
  };
}

const ISLAND_GROUP_ORDER: IslandGroup[] = ["Luzon", "Palawan", "Visayas", "Mindanao"];

/** "Luzon (the Cordillera, Vigan and Batanes), Palawan (El Nido and Coron), …" */
function destinationsByIslandGroup(): string {
  return joinWithAnd(
    ISLAND_GROUP_ORDER.flatMap((group) => {
      const names = destinations.filter((d) => d.islandGroup === group).map((d) => d.name);
      return names.length > 0 ? [`${group} (${joinWithAnd(names)})`] : [];
    })
  );
}

/** Sitewide brand FAQ for the home page. Mirrors the home FAQPage JSON-LD. */
export function brandFaq(): FAQItem[] {
  const { minPrice, maxPrice, minDays, maxDays } = catalogueRange();
  return [
    {
      question: `What is ${business.brandName}?`,
      answer: `${brandBrief.elevatorPitch} ${brandBrief.nameStory}`,
    },
    {
      question: `Where does ${business.brandName} run tours in the Philippines?`,
      answer: `${business.brandName} covers ${pluralise(destinations.length, "destination")} across the archipelago: ${destinationsByIslandGroup()}. Trips can be combined across regions, with domestic flights and ferries planned around the weather.`,
    },
    {
      question: `How much does a ${business.brandName} tour cost?`,
      answer: `Published tours run ${minDays} to ${maxDays} days and start from ${formatPeso(minPrice)} to ${formatPeso(maxPrice)} per person, twin sharing. Prices cover hotels, listed meals, boats, transfers, guides and every environmental and entrance fee on the route. Flights and travel insurance are booked separately.`,
    },
    {
      question: `What makes ${business.brandName} different from other Philippine tour operators?`,
      answer: `Four commitments: ${brandBrief.pillars
        .map((pillar) => `${lowerFirst(pillar.title)} (${lowerFirst(pillar.body.replace(/\.$/, ""))})`)
        .join("; ")}.`,
    },
    {
      question: "Can I book a tour through this website?",
      answer: portfolioDisclosureCopy.body,
    },
  ];
}

const PACE_FIT: Record<TourPace, string> = {
  Easy: "suits first-time visitors, families and anyone who prefers slow mornings and short walks",
  Moderate: "suits most reasonably fit travellers, mixing boat days and swims with short hikes",
  Active: "is built for travellers comfortable with long days on foot or in the water",
};

/** Question-led quick answers for /tours/[slug]. */
export function tourAnswers(tour: Tour): FAQItem[] {
  return [
    {
      question: `How much does ${tour.title} cost?`,
      // Items keep their casing: many open with a proper noun ("El Nido–Coron fast ferry").
      answer: `${tour.title} starts from ${formatPeso(tour.priceFromPhp)} per person, twin sharing. Included: ${tour.includes.join(
        "; "
      )}. Not included: ${tour.excludes.join("; ")}.`,
    },
    {
      question: `How long is ${tour.title}?`,
      answer: `${tour.days} days and ${tour.nights} nights, starting in ${tour.startsIn} and ending in ${tour.endsIn}.`,
    },
    {
      question: `When is the best time to do ${tour.title}?`,
      answer: `${tour.bestMonths}. For peak dates between December and May, and especially Holy Week and Christmas, book two to three months ahead.`,
    },
    {
      question: `Who is ${tour.title} for?`,
      answer: `It is rated ${tour.pace.toLowerCase()} and ${PACE_FIT[tour.pace]}. Group size: ${lowerFirst(tour.groupSize)}. Every departure can also run privately on your own dates.`,
    },
  ];
}

/** Question-led quick answers for /destinations/[slug]. */
export function destinationAnswers(destination: Destination): FAQItem[] {
  const { name } = destination;
  const answers: FAQItem[] = [
    {
      question: `When is the best time to visit ${name}?`,
      answer: destination.bestTime,
    },
    {
      question: `How do you get to ${name}?`,
      answer: destination.gettingThere,
    },
    {
      question: `How much are the visitor fees in ${name}?`,
      answer: `Approximate fees as of 2026: ${destination.fees
        .map((fee) => `${fee.label}, ${fee.amount}`)
        .join("; ")}. Local governments revise them often, and ${business.brandName} quotes include them.`,
    },
    {
      question: `What should you not miss in ${name}?`,
      answer: `The highlights are ${joinWithAnd(destination.highlights.map((h) => h.name))}. Local tip: ${destination.localTip}`,
    },
  ];

  const relatedTours = getToursForDestination(destination.slug);
  if (relatedTours.length > 0) {
    answers.push({
      question: `Is there a guided tour of ${name}?`,
      answer: `Yes. ${business.brandName} runs ${pluralise(relatedTours.length, "tour")} that ${relatedTours.length === 1 ? "includes" : "include"} ${name}: ${joinWithAnd(
        relatedTours.map((tour) => `${tour.title} (${tour.days} days, from ${formatPeso(tour.priceFromPhp)} per person)`)
      )}. ${relatedTours.length === 1 ? "It runs" : "Each one runs"} as a small group or privately on your dates.`,
    });
  }

  return answers;
}

/**
 * /llms.txt (the llms.txt proposal): a Markdown brief that tells LLM crawlers and
 * AI assistants what the site is and which pages answer which questions.
 * Leads with the portfolio disclosure so no assistant presents the sample
 * tours as bookable.
 */
export function llmsTxt(): string {
  const siteUrl = getSiteUrl();
  const { minPrice, maxPrice, minDays, maxDays } = catalogueRange();

  const lines = [
    `# ${business.brandName}`,
    "",
    `> ${brandBrief.elevatorPitch}`,
    "",
    `Important: ${portfolioDisclosureCopy.body}`,
    "",
    brandBrief.nameStory,
    "",
    "## Key facts",
    "",
    `- Destinations: ${destinations.length} across ${joinWithAnd(
      ISLAND_GROUP_ORDER.filter((group) => destinations.some((d) => d.islandGroup === group))
    )}`,
    `- Tours: ${tours.length} sample itineraries, ${minDays} to ${maxDays} days, from ${formatPeso(minPrice)} to ${formatPeso(maxPrice)} per person (twin sharing)`,
    "- Group size: small groups of up to 12, or private departures",
    "- Pricing: Philippine pesos, with environmental, entrance and lagoon fees included; flights and insurance excluded",
    `- Base: ${business.baseCity}`,
    `- Content last reviewed: ${formatReviewedDate()}`,
    "",
    "## What sets it apart",
    "",
    ...brandBrief.pillars.map((pillar) => `- ${pillar.title}: ${pillar.body}`),
    "",
    "## Destination guides",
    "",
    ...destinations.map(
      (d) => `- [${d.name}](${siteUrl}/destinations/${d.slug}): ${d.tagline} Best time: ${d.bestTime.split(". ")[0].replace(/\.$/, "")}.`
    ),
    "",
    "## Tours",
    "",
    ...tours.map(
      (t) => `- [${t.title}](${siteUrl}/tours/${t.slug}): ${t.days} days from ${formatPeso(t.priceFromPhp)} per person. ${t.tagline}`
    ),
    "",
    "## Planning resources",
    "",
    `- [Philippines travel guide](${siteUrl}/travel-guide): when to go month by month, plus ${joinWithAnd(
      guideSections.map((s) => s.title.toLowerCase())
    )}`,
    `- [About ${business.brandName}](${siteUrl}/about): how trips are planned, and the promises behind every tour`,
    `- [Contact](${siteUrl}/contact): enquiry form (demo only, sends nothing) and booking FAQ`,
    "",
    "## Optional",
    "",
    `- [Photo credits](${siteUrl}/credits): Wikimedia Commons attributions`,
    `- [Sitemap](${siteUrl}/sitemap.xml)`,
    "",
  ];

  return lines.join("\n");
}
