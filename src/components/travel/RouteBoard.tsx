import Link from "next/link";
import { destinations } from "@/data/destinations";

/**
 * The site's signature element: a painted jeepney route signboard listing
 * every destination, each one a link. Jeepney boards string their stops
 * together with dashes, so the separators here are dashes too.
 */
export function RouteBoard() {
  return (
    <div className="signboard px-6 py-7 md:px-10 md:py-9">
      <h2 className="signboard-text text-xl md:text-2xl">
        <span lang="tl">Saan tayo?</span> Where to?
      </h2>
      <ul className="signboard-text mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[clamp(1.9rem,1.1rem+3.2vw,3.75rem)]">
        {destinations.map((destination, index) => (
          <li key={destination.slug} className="inline-flex items-baseline gap-3">
            <Link
              href={`/destinations/${destination.slug}`}
              className="decoration-signboard-edge decoration-[0.12em] underline-offset-[0.14em] hover:underline focus-visible:underline"
            >
              {destination.name}
            </Link>
            {index < destinations.length - 1 && (
              <span aria-hidden="true" className="text-signboard-edge">
                –
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
