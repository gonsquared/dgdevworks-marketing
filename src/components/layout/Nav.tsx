"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Logotype } from "./Logotype";
import { ThemeToggle } from "./ThemeToggle";
import { MobileNavPanel } from "./MobileNavPanel";
import { Button } from "@/components/ui/Button";
import { navLinks } from "@/lib/navLinks";
import { PORTFOLIO_CONTACT_URL } from "@/data/portfolioDisclosure";

/**
 * Sticky global nav: Logotype, desktop link list with an accent underline,
 * ThemeToggle, persistent "Get in Touch" button (opens the portfolio
 * author's contact section in a new tab), and a mobile hamburger
 * that opens the full-height MobileNavPanel dialog. Rendered once in the
 * root layout so it appears on every route.
 */
export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Tracks the pathname the mobile panel's open state was last computed
  // for, so we can reset it during render on route change (React's
  // recommended "adjusting state during rendering" pattern) instead of
  // calling setState synchronously inside an effect.
  const [lastPathname, setLastPathname] = useState(pathname);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-rule bg-bg/95 backdrop-blur">
      {/* Full-bleed accent rule that draws in on scroll. Transform-only
          animation, no layout cost. */}
      <div
        aria-hidden="true"
        className={clsx(
          "pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-[420ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]",
          scrolled ? "scale-x-100" : "scale-x-0"
        )}
      />

      {/* id targeted by MobileNavPanel to inert the header's own interactive
          content (logo link, plan-my-trip button, hamburger) while the
          mobile dialog is open — the panel itself lives in a sibling node
          below, outside this subtree, so inerting this div never inerts
          the dialog. */}
      <div
        id="site-header-content"
        className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between px-6 md:px-8 lg:px-10"
      >
        <Logotype />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={clsx(
                      "group relative flex items-center py-2 text-ui text-text-secondary transition-colors hover:text-text-primary",
                      isActive && "text-text-primary"
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={clsx(
                        "absolute -bottom-0.5 left-0 h-0.5 w-full origin-left bg-accent transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle className="hidden md:inline-flex" />
          {/* Wrapper owns visibility: Button's own inline-flex would override `hidden`. */}
          <span className="hidden sm:inline-flex">
            <Button href={PORTFOLIO_CONTACT_URL} external size="sm">
              Get in Touch{" "}
              <span className="sr-only">(opens in new tab)</span>
            </Button>
          </span>
          <button
            ref={hamburgerRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text-primary md:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
              <path d="M2.5 6h15M2.5 14h15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-nav-panel">
        <MobileNavPanel open={mobileOpen} onClose={() => setMobileOpen(false)} triggerRef={hamburgerRef} />
      </div>
    </header>
  );
}
