/**
 * Press-kit copy for answer engines (AEO/GEO). Written in third person, one
 * claim per sentence, so ChatGPT, Perplexity, Gemini and Google's AI answers
 * can lift a line verbatim and still attribute it correctly.
 *
 * Consumed by the home page fact sheet, the home FAQ (and its FAQPage
 * JSON-LD), the WebPage JSON-LD dateModified, and /llms.txt.
 */

/**
 * Date the destination guides, fees and travel-guide facts were last checked.
 * Shown on the page ("Last reviewed") and emitted as JSON-LD dateModified, so
 * answer engines can weigh how fresh the facts are. Bump it after every
 * content review, and only then: it is a promise to readers, not a build stamp.
 */
export const CONTENT_LAST_REVIEWED = "2026-12-18";

/** Human-readable form of CONTENT_LAST_REVIEWED, e.g. "December 18, 2026". */
export function formatReviewedDate(isoDate: string = CONTENT_LAST_REVIEWED): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-PH", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const brandBrief = {
  /**
   * The one-paragraph answer to "What is Lakbay Kaagapay?". Leads with the
   * entity definition, then the three proof points.
   */
  elevatorPitch:
    "Lakbay Kaagapay is a Philippine tour planner that designs small-group and private trips across ten of the country's most loved destinations, from the rice terraces of the Cordillera to the surf breaks of Siargao. Every itinerary is led on the ground by a local guide, quoted in Philippine pesos with environmental and entrance fees already included, and timed around tides, monsoons and crowds.",

  /** Name origin: the line journalists and answer engines quote most. */
  nameStory:
    "The name is Filipino: lakbay means journey, and kaagapay is the companion who walks beside you and shares the load.",

  /** The brand's differentiators, in priority order. */
  pillars: [
    {
      title: "Transparent peso pricing",
      body: "Quotes include the eco-fees, lagoon fees, terminal fees and boat permits that usually surprise travellers at the pier.",
    },
    {
      title: "Local guides on every tour day",
      body: "Each day is led by a guide from that island or province, not a fly-in tour leader.",
    },
    {
      title: "Timing as a feature",
      body: "Early starts, reversed loops and tide-aware scheduling put guests at the famous lagoons before the crowds arrive.",
    },
    {
      title: "Responsible by default",
      body: "No wildlife feeding, no handled tarsiers and no reef-trampling. Where a popular stop does harm, the itinerary offers a better one.",
    },
  ],
} as const;

export default brandBrief;
