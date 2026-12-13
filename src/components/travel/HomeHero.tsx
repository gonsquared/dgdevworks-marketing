import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";

/**
 * Full-bleed photographic hero: Bacuit Bay at El Nido, with the headline
 * set low over a Deep Sulu gradient so the water stays visible above it.
 * The photo's slow settle-in is the page's one orchestrated motion moment
 * (disabled under prefers-reduced-motion via the global rule).
 */
export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[86svh] items-end overflow-hidden bg-[#0a2e36]">
      <div className="hero-settle absolute inset-0 -z-10">
        <Photo name="hero" priority sizes="100vw" alt="" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a2e36] via-[#0a2e36]/55 to-transparent"
      />

      <Container className="pb-12 pt-40 md:pb-16">
        <h1 className="heading-masthead max-w-[14ch] text-white">
          7,641 islands. Let&apos;s start with the best ones.
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="text-body-lead text-white/90 md:col-span-7">
            Small-group and private tours across the Philippines, planned by locals. Prices in pesos,
            every fee included, and a guide beside you from the first boat to the last sunset.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <Button href="/tours" size="lg" className="on-photo-solid">
              Find your tour
            </Button>
            <Button href="/destinations" variant="outline" size="lg" className="on-photo-outline">
              Explore destinations
            </Button>
          </div>
        </div>
        <p className="text-small mt-10 text-white/75">Pictured: Bacuit Bay, El Nido, Palawan</p>
      </Container>
    </section>
  );
}
