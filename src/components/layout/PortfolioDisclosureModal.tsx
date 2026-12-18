"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { portfolioDisclosureCopy as copy } from "@/data/portfolioDisclosure";
import { useModalDialog } from "@/lib/useModalDialog";

export const DISMISSED_KEY = "lakbay-portfolio-disclosure-dismissed";
const OPEN_DELAY_MS = 300;

/** Fails open (treats as not-yet-dismissed) if sessionStorage throws, e.g. private-mode restrictions. */
function readDismissed(): boolean {
  try {
    return window.sessionStorage.getItem(DISMISSED_KEY) === "true";
  } catch {
    return false;
  }
}

/** Fails open silently — if this throws, the modal simply may reappear next mount, never crashes. */
function persistDismissed(): void {
  try {
    window.sessionStorage.setItem(DISMISSED_KEY, "true");
  } catch {
    // Intentionally ignored — see readDismissed() fail-open rationale.
  }
}

/**
 * Sitewide, once-per-session disclosure that this site is a self-built
 * portfolio project, with a direct path to /contact. Mounted as a client
 * leaf sibling of <Nav /> in src/app/layout.tsx, gated by a sessionStorage
 * flag so it shows once per browsing session regardless of entry route.
 *
 * Dialog mechanics (Tab trap, Esc, inert background, scroll lock, focus
 * return) come from useModalDialog.
 */
export function PortfolioDisclosureModal() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Decide once on mount whether to show the disclosure this session; if not
  // already dismissed, open after a 300ms settle delay so page content paints
  // first (no blocking script, unlike the theme-init script).
  useEffect(() => {
    if (readDismissed()) return;

    const timer = setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    persistDismissed();
    setOpen(false);
  }

  // Initial focus goes to the close (X) button, so keyboard and
  // screen-reader users can dismiss without risking an accidental Enter on
  // the primary "Get in touch" CTA.
  useModalDialog({ open, onClose: dismiss, panelRef, initialFocusRef: closeButtonRef });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          onClick={dismiss}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: "easeInOut" }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-disclosure-heading"
            aria-describedby="portfolio-disclosure-body"
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[460px] rounded-2xl border border-border bg-surface p-8"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={dismiss}
              aria-label={copy.closeButtonAriaLabel}
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-text-primary"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                ×
              </span>
            </button>

            <p className="text-ui text-accent">{copy.eyebrow}</p>
            <h2 id="portfolio-disclosure-heading" className="heading-h3 text-text-primary mt-3">
              {copy.heading}
            </h2>
            <p id="portfolio-disclosure-body" className="text-body text-text-secondary mt-3">
              {copy.body}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button variant="ghost" size="md" onClick={dismiss}>
                {copy.secondaryCtaLabel}
              </Button>
              <Button variant="solid" size="md" href={copy.primaryCtaHref} external onClick={dismiss}>
                {copy.primaryCtaLabel}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
