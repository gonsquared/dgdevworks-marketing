import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { business } from "@/data/business";
import type { PhotoKey } from "@/data/types";

export interface ClosingBandProps {
  heading?: string;
  subheading?: string;
  photo?: PhotoKey;
}

/** Photo-backed closing call to action used at the foot of most pages. */
export function ClosingBand({
  heading = "Tell us when you're free. We'll plan the rest.",
  subheading = "Send your dates, your pace and who's coming. Within a day you'll get a draft itinerary and a clear quote in pesos, with no deposit until you're happy with it.",
  photo = "panglao",
}: ClosingBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0a2e36] py-24 md:py-32">
      <div className="absolute inset-0 -z-10 opacity-45">
        <Photo name={photo} alt="" sizes="100vw" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a2e36] via-[#0a2e36]/80 to-[#0a2e36]/30"
      />
      <Container>
        <div className="max-w-2xl">
          <h2 className="heading-display text-white">{heading}</h2>
          <p className="text-body-lead mt-5 text-white/85">{subheading}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href="/contact" size="lg" className="on-photo-solid">
              Plan my trip
            </Button>
            <a
              href={`mailto:${business.contactEmail}`}
              className="text-ui text-white underline decoration-white/50 underline-offset-4 hover:decoration-white"
            >
              {business.contactEmail}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
