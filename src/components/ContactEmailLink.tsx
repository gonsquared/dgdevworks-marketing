"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { business } from "@/data/business";
import { contactEmailNoticeCopy as copy } from "@/data/portfolioDisclosure";

const BACKGROUND_LANDMARK_IDS = ["site-header-content", "main-content", "site-footer-content"];

interface ContactEmailNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Tells the visitor the contact address is a portfolio sample and what a
 * live site would do instead. Back is the only action and only closes it;
 * Escape and a backdrop click close it too.
 *
 * Same dialog mechanics as PrivacyPolicyModal (portal, inert landmarks,
 * scroll lock, focus return, reduced motion). Two differences: the panel has
 * a single focusable control, so Tab just stays on Back; and keys are caught
 * on window in the capture phase and stopped there, so when this opens from
 * the email link inside the privacy policy, Escape closes only this notice
 * and the policy's own document-level handler never sees it.
 */
function ContactEmailNoticeModal({ open, onClose }: ContactEmailNoticeModalProps) {
  const headingId = useId();
  const bodyId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const landmarks = BACKGROUND_LANDMARK_IDS.map((id) => document.getElementById(id));
    const newlyInerted = landmarks.filter((el): el is HTMLElement => !!el && !el.hasAttribute("inert"));
    for (const el of newlyInerted) {
      el.setAttribute("inert", "");
      el.setAttribute("aria-hidden", "true");
    }

    panelRef.current?.querySelector<HTMLButtonElement>("button")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
      } else if (event.key === "Tab") {
        // Back is the only focusable control: keep focus on it.
        event.preventDefault();
        event.stopPropagation();
        panelRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
      document.body.style.overflow = previousOverflow;
      // Release only what this dialog inerted, so a privacy policy still
      // open underneath keeps the page behind it inert.
      for (const el of newlyInerted) {
        el.removeAttribute("inert");
        el.removeAttribute("aria-hidden");
      }
      const restoreTarget =
        previousActiveElement && document.contains(previousActiveElement) ? previousActiveElement : document.body;
      restoreTarget.focus();
    };
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: "easeInOut" }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={headingId}
            aria-describedby={bodyId}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[460px] rounded-2xl border border-border bg-surface p-8"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
          >
            <p className="text-ui text-accent">{copy.eyebrow}</p>
            <h2 id={headingId} className="heading-h3 text-text-primary mt-3">
              {copy.heading}
            </h2>
            <div id={bodyId}>
              <p className="text-body text-text-secondary mt-3">
                {copy.demoBodyLead} <span className="text-text-primary break-all">{business.contactEmail}</span>{" "}
                {copy.demoBodyTail}
              </p>
              <p className="text-body text-text-secondary mt-3">{copy.realSiteBody}</p>
            </div>

            <div className="mt-6 flex justify-end">
              <Button variant="solid" size="md" onClick={onClose}>
                {copy.backLabel}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export interface ContactEmailLinkProps {
  /** Replaces the default inline-link styling. */
  className?: string;
}

/**
 * The site's contact email. It stays a real mailto: anchor, so without JS it
 * still works as a normal link, but a click opens the portfolio notice
 * instead of the visitor's mail app.
 */
export function ContactEmailLink({ className = "text-ui text-accent hover:text-accent-hover" }: ContactEmailLinkProps) {
  const [open, setOpen] = useState(false);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setOpen(true);
  }

  return (
    <>
      <a href={`mailto:${business.contactEmail}`} onClick={handleClick} aria-haspopup="dialog" className={className}>
        {business.contactEmail}
      </a>
      <ContactEmailNoticeModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
