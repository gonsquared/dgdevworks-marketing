import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { ClosingBand } from "@/components/travel/ClosingBand";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About us: local guides, honest peso prices",
  description:
    "Lakbay means journey. Kaagapay is the one who walks beside you. Here's how Lakbay Kaagapay plans Philippine trips, and the promises behind every tour.",
  path: "/about",
});

const PLANNING_STEPS = [
  {
    title: "You tell us the shape of the trip",
    body: "Dates, budget, who's coming, and how you like to travel: sunrise hikes or slow mornings, street food or resort dinners.",
  },
  {
    title: "We send a draft within a day",
    body: "A day-by-day plan with hotels, boat days and transfers mapped out, plus a quote in pesos that already includes every fee.",
  },
  {
    title: "We adjust until it's right",
    body: "Swap a beach day for a dive, add a night in Vigan, or downgrade the hotel to upgrade the boat. You approve, then pay a 30% deposit.",
  },
  {
    title: "A local walks it with you",
    body: "On the ground, a guide from that island or province is with you each tour day, and a planner is on WhatsApp if the weather rearranges things.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Section size="loose">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h1 className="heading-display">
              <span lang="tl">Lakbay</span> is the journey. <span lang="tl">Kaagapay</span> is who walks it
              with you.
            </h1>
            <p className="text-body-lead text-text-secondary mt-6">
              In Filipino, a <em lang="tl">kaagapay</em> is a companion who walks at your side and shares
              the load: the friend who knows which jeepney to take, which carinderia is good, and when to
              leave so the lagoon is still quiet.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <Photo name="vigan" priority sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
        </div>
      </Section>

      <Section rule="top">
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 className="heading-h2 lg:col-span-4">Why we exist</h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-body text-text-secondary">
              The Philippines is 7,641 islands of extraordinary places, and it can be hard work to travel.
              Ferries change with the weather. Every municipality has its own environmental fee. The famous
              stops fill up by 10 a.m., and the best ones don&apos;t have websites.
            </p>
            <p className="text-body text-text-secondary mt-4">
              We plan trips the way we&apos;d plan them for our own family visiting from abroad, or our
              barkada flying in from Manila: realistic pacing, honest prices, local people leading the way,
              and a backup plan for when the habagat has other ideas.
            </p>
            <p className="text-body text-text-secondary mt-4">
              We plan for both international visitors and Filipino travellers. Everyone gets the same
              itineraries in English and prices in pesos, and where locals pay lower fees, we pass those
              savings on.
            </p>
          </div>
        </div>
      </Section>

      <Section rule="top" className="bg-surface" aria-labelledby="how-heading">
        <h2 id="how-heading" className="heading-h2">
          How a trip comes together
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {PLANNING_STEPS.map((step, index) => (
            <li key={step.title} className="border-t-2 border-accent pt-5">
              <span className="font-heading text-accent text-4xl font-extrabold leading-none">{index + 1}</span>
              <h3 className="heading-h4 mt-4">{step.title}</h3>
              <p className="text-body text-text-secondary mt-2">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section rule="top" size="tight">
        <div className="callout-tip rounded-xl px-6 py-5">
          <h2 className="heading-h4">A note on this site</h2>
          <p className="text-body text-text-secondary mt-2">
            Lakbay Kaagapay is a portfolio project that shows how a Philippine travel brand could look and
            read. The destination guides are researched and current as of 2026. The tours, prices and contact
            details are realistic samples, not live offers.
          </p>
        </div>
      </Section>

      <ClosingBand photo="batanes" />
    </>
  );
}
