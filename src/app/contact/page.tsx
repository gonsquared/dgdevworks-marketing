import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ContactForm, ContactFormFromQuery } from "@/components/ContactForm";
import { TrustLine } from "@/components/TrustLine";
import { JsonLd } from "@/components/JsonLd";
import { contactFaq } from "@/data/faq";
import { business } from "@/data/business";
import { buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Plan my trip",
  description:
    "Tell Lakbay Kaagapay where and when you'd like to travel in the Philippines. You'll get a free draft itinerary and a clear quote in pesos within one working day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(contactFaq)} />

      <Section>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="heading-display">Plan my trip</h1>
            <p className="text-body-lead text-text-secondary mt-5">
              Tell us roughly where, when and who&apos;s coming. A trip planner will reply within one
              working day with a draft itinerary and a quote in pesos. Planning is free.
            </p>
            <div className="mt-10 rounded-2xl border border-border bg-surface p-6 md:p-8">
              <h2 className="heading-h3 mb-6">Your trip</h2>
              <Suspense fallback={<ContactForm />}>
                <ContactFormFromQuery />
              </Suspense>
            </div>
            <TrustLine className="mt-4">
              {business.trustLine}{" "}
              <Link href="/privacy" className="text-accent underline hover:text-accent-hover">
                Privacy policy
              </Link>
            </TrustLine>
          </div>

          <div className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <Photo name="siquijor" sizes="(min-width: 1024px) 33vw, 100vw" />
            </div>

            <div>
              <h2 className="heading-h3">Rather talk to someone?</h2>
              <dl className="mt-4 flex flex-col gap-3">
                <div>
                  <dt className="text-small text-text-tertiary">Email</dt>
                  <dd>
                    <a href={`mailto:${business.contactEmail}`} className="text-ui text-accent hover:text-accent-hover">
                      {business.contactEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-small text-text-tertiary">Phone, Viber and WhatsApp</dt>
                  <dd className="text-ui">{business.phone}</dd>
                </div>
                <div>
                  <dt className="text-small text-text-tertiary">Office hours</dt>
                  <dd className="text-ui">Monday to Saturday, 8 a.m. to 6 p.m. Philippine time</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="heading-h3">Before you ask</h2>
              <FAQAccordion items={contactFaq} className="mt-5" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
