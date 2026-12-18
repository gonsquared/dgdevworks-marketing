import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import {
  ANSWER_ENGINE_BOTS,
  brandFaq,
  catalogueRange,
  destinationAnswers,
  joinWithAnd,
  llmsTxt,
  tourAnswers,
} from "@/lib/aeo";
import { travelAgencyJsonLd, webPageJsonLd } from "@/lib/seo";
import robots from "@/app/robots";
import { GET as llmsRoute } from "@/app/llms.txt/route";
import { CONTENT_LAST_REVIEWED, formatReviewedDate } from "@/data/brandBrief";
import { destinations } from "@/data/destinations";
import { portfolioDisclosureCopy } from "@/data/portfolioDisclosure";
import { formatPeso, getToursForDestination, tours } from "@/data/tours";

describe("joinWithAnd", () => {
  it("joins lists the way the copy reads", () => {
    expect(joinWithAnd([])).toBe("");
    expect(joinWithAnd(["A"])).toBe("A");
    expect(joinWithAnd(["A", "B"])).toBe("A and B");
    expect(joinWithAnd(["A", "B", "C"])).toBe("A, B and C");
  });
});

describe("brandFaq", () => {
  const faq = brandFaq();

  it("opens with the entity definition", () => {
    expect(faq[0].question).toBe("What is Lakbay Kaagapay?");
    expect(faq[0].answer).toMatch(/^Lakbay Kaagapay is a Philippine tour planner/);
  });

  it("quotes the real catalogue price range", () => {
    const { minPrice, maxPrice } = catalogueRange();
    const cost = faq.find((item) => item.question.startsWith("How much"))!;
    expect(cost.answer).toContain(formatPeso(minPrice));
    expect(cost.answer).toContain(formatPeso(maxPrice));
  });

  it("names every destination", () => {
    const where = faq.find((item) => item.question.startsWith("Where"))!;
    for (const destination of destinations) expect(where.answer).toContain(destination.name);
  });

  it("tells answer engines the site takes no bookings, in the disclosure's own words", () => {
    const booking = faq.find((item) => item.question.includes("book"))!;
    expect(booking.answer).toBe(portfolioDisclosureCopy.body);
  });
});

describe.each(destinations.map((d) => [d.slug, d] as const))("destinationAnswers(%s)", (_slug, destination) => {
  const answers = destinationAnswers(destination);

  it("answers best time and getting there with the guide's own text", () => {
    expect(answers.find((a) => a.question.startsWith("When"))!.answer).toBe(destination.bestTime);
    expect(answers.find((a) => a.question.startsWith("How do you get"))!.answer).toBe(destination.gettingThere);
  });

  it("lists every fee and highlight", () => {
    const text = answers.map((a) => a.answer).join(" ");
    for (const fee of destination.fees) expect(text).toContain(fee.amount);
    for (const highlight of destination.highlights) expect(text).toContain(highlight.name);
  });

  it("offers a guided-tour answer only when a tour goes there", () => {
    const related = getToursForDestination(destination.slug);
    const tourAnswer = answers.find((a) => a.question.startsWith("Is there a guided tour"));
    expect(Boolean(tourAnswer)).toBe(related.length > 0);
    for (const tour of related) expect(tourAnswer!.answer).toContain(tour.title);
  });

  it("has unique questions", () => {
    expect(new Set(answers.map((a) => a.question)).size).toBe(answers.length);
  });
});

describe.each(tours.map((t) => [t.slug, t] as const))("tourAnswers(%s)", (_slug, tour) => {
  const answers = tourAnswers(tour);
  const text = answers.map((a) => a.answer).join(" ");

  it("states price, length and best months", () => {
    expect(text).toContain(formatPeso(tour.priceFromPhp));
    expect(text).toContain(`${tour.days} days and ${tour.nights} nights`);
    expect(text).toContain(tour.bestMonths);
  });

  it("spells out every inclusion and exclusion", () => {
    for (const item of [...tour.includes, ...tour.excludes]) expect(text.toLowerCase()).toContain(item.toLowerCase());
  });
});

describe("llmsTxt", () => {
  const body = llmsTxt();

  it("follows the llms.txt shape: H1, blockquote summary, H2 link sections", () => {
    const lines = body.split("\n");
    expect(lines[0]).toBe("# Lakbay Kaagapay");
    expect(lines.find((line) => line.startsWith("> "))).toBeDefined();
    expect(body).toMatch(/^## Destination guides$/m);
    expect(body).toMatch(/^## Tours$/m);
  });

  it("leads with the portfolio disclosure before any tour is listed", () => {
    expect(body.indexOf(portfolioDisclosureCopy.body)).toBeGreaterThan(-1);
    expect(body.indexOf(portfolioDisclosureCopy.body)).toBeLessThan(body.indexOf("## Tours"));
  });

  it("links every destination and tour with an absolute URL", () => {
    for (const d of destinations) expect(body).toMatch(new RegExp(`\\]\\(https?://[^)]+/destinations/${d.slug}\\)`));
    for (const t of tours) expect(body).toMatch(new RegExp(`\\]\\(https?://[^)]+/tours/${t.slug}\\)`));
  });

  it("is served by the static route as UTF-8 plain text", async () => {
    const response = llmsRoute();
    expect(response.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    expect(await response.text()).toBe(body);
  });
});

describe("AEO JSON-LD", () => {
  it("webPageJsonLd carries the content review date and links to the site entities", () => {
    const data = webPageJsonLd({ name: "X", description: "Y", path: "/travel-guide" });
    expect(data.dateModified).toBe(CONTENT_LAST_REVIEWED);
    expect(data.url).toMatch(/\/travel-guide$/);
    expect(data.isPartOf["@id"]).toMatch(/\/#website$/);
    expect(data).not.toHaveProperty("speakable");
  });

  it("webPageJsonLd adds a SpeakableSpecification when asked", () => {
    const data = webPageJsonLd({ name: "X", description: "Y", path: "", speakable: ["[data-speakable]"] });
    expect(data.speakable).toEqual({ "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] });
  });

  it("travelAgencyJsonLd lists every tour in its offer catalogue and its expertise", () => {
    const data = travelAgencyJsonLd();
    expect(data.hasOfferCatalog.itemListElement).toHaveLength(tours.length);
    expect(data.knowsAbout).toEqual(expect.arrayContaining(destinations.map((d) => d.name)));
    const { minPrice, maxPrice } = catalogueRange();
    expect(data.priceRange).toBe(`${formatPeso(minPrice)}–${formatPeso(maxPrice)}`);
  });

  it("CONTENT_LAST_REVIEWED is a real ISO date and formats for readers", () => {
    expect(CONTENT_LAST_REVIEWED).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(formatReviewedDate("2026-12-18")).toBe("December 18, 2026");
  });
});

describe("robots.txt welcomes answer engines", () => {
  const rules = robots().rules;
  const list = Array.isArray(rules) ? rules : [rules];

  it("allows every rule group to crawl the whole site", () => {
    for (const rule of list) expect(rule.allow).toBe("/");
    for (const rule of list) expect(rule.disallow).toBeUndefined();
  });

  it("names the major answer-engine crawlers", () => {
    const named = list.flatMap((rule) => (Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent]));
    for (const bot of ["OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) expect(named).toContain(bot);
    expect(named).toEqual(expect.arrayContaining(ANSWER_ENGINE_BOTS));
  });
});

describe("vercel.json serves /llms.txt as UTF-8", () => {
  it("sets a charset so peso signs survive", () => {
    const vercel = JSON.parse(readFileSync(path.resolve(__dirname, "../../../vercel.json"), "utf8")) as {
      headers: { source: string; headers: { key: string; value: string }[] }[];
    };
    const rule = vercel.headers.find((r) => r.source === "/llms.txt");
    expect(rule?.headers).toContainEqual({ key: "Content-Type", value: "text/plain; charset=utf-8" });
  });
});
