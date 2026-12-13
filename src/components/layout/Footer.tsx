import Link from "next/link";
import { Logotype } from "./Logotype";
import { navLinks } from "@/lib/navLinks";
import { business } from "@/data/business";
import { PrivacyPolicyLink } from "@/components/PrivacyPolicyModal";
import { destinations } from "@/data/destinations";
import { Container } from "@/components/ui/Section";

const YEAR = new Date().getFullYear();

/**
 * Global footer: brand block with contact details, site links, every
 * destination guide, the privacy policy, and the photo-credits link the CC
 * licenses require.
 * Rendered once in the root layout so it appears on every route.
 */
export function Footer() {
  return (
    <footer id="site-footer-content" role="contentinfo" className="border-t border-rule bg-surface">
      <Container>
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logotype />
            <p className="text-body text-text-secondary mt-4 max-w-sm">{business.tagline}</p>
            <address className="mt-5 flex flex-col gap-1.5 not-italic">
              <a href={`mailto:${business.contactEmail}`} className="text-ui text-accent hover:text-accent-hover">
                {business.contactEmail}
              </a>
              <span className="text-ui text-text-secondary">{business.phone}</span>
              <span className="text-ui text-text-secondary">{business.baseCity}</span>
            </address>
          </div>

          <nav aria-label="Site" className="lg:col-span-2">
            <p className="text-ui text-text-primary">Explore</p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <Link href="/" className="text-ui text-text-secondary hover:text-text-primary">
                  Home
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ui text-text-secondary hover:text-text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Destinations" className="lg:col-span-5">
            <p className="text-ui text-text-primary">Destinations</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {destinations.map((destination) => (
                <li key={destination.slug}>
                  <Link
                    href={`/destinations/${destination.slug}`}
                    className="text-ui text-text-secondary hover:text-text-primary"
                  >
                    {destination.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-rule py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-small text-text-tertiary">
            © {YEAR} {business.brandName}. A portfolio project, not a licensed tour operator.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <PrivacyPolicyLink openOnHash className="text-small text-text-secondary hover:text-text-primary">
              Privacy
            </PrivacyPolicyLink>
            <Link href="/credits" className="text-small text-text-secondary hover:text-text-primary">
              Photo credits
            </Link>
            <a
              href={business.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small text-text-secondary hover:text-text-primary"
            >
              Facebook
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a
              href={business.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small text-text-secondary hover:text-text-primary"
            >
              Instagram
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
