import { Section } from "@/components/ui/Section";
import { formatReviewedDate } from "@/data/brandBrief";
import type { FAQItem } from "@/data/types";

export interface QuickAnswersProps {
  /** Must be the same array passed to faqPageJsonLd() on the page. */
  items: FAQItem[];
  heading?: string;
  intro?: string;
}

/**
 * Always-visible question-and-answer block for answer engines (AEO). Unlike
 * FAQAccordion, every answer is rendered open: answer engines and featured
 * snippets favour text a reader can see without interacting. Pair it with
 * <JsonLd data={faqPageJsonLd(items)} /> using the same `items`.
 */
export function QuickAnswers({ items, heading = "Quick answers", intro }: QuickAnswersProps) {
  return (
    <Section rule="top" aria-labelledby="quick-answers-heading">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="quick-answers-heading" className="heading-h2">
            {heading}
          </h2>
          {intro && <p className="text-body text-text-secondary mt-4">{intro}</p>}
          <p className="text-small text-text-tertiary mt-4">Last reviewed {formatReviewedDate()}</p>
        </div>
        <dl className="flex flex-col gap-8 lg:col-span-7 lg:col-start-6">
          {items.map((item) => (
            <div key={item.question} className="border-l-2 border-accent pl-5">
              <dt className="heading-h4">{item.question}</dt>
              <dd className="text-body text-text-secondary mt-2">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
