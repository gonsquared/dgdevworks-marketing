"use client";

import { useId, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { business } from "@/data/business";
import { contactEmailNoticeCopy as copy } from "@/data/portfolioDisclosure";
import { useCanPortal, useModalDialog } from "@/lib/useModalDialog";

interface ContactEmailNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Tells the visitor the contact address is a portfolio sample and what a
 * live site would do instead. Back is the only action and only closes it;
 * Escape and a backdrop click close it too. Dialog mechanics (focus, inert
 * background, scroll lock, nesting inside the privacy policy) come from
 * useModalDialog.
 */
function ContactEmailNoticeModal({ open, onClose }: ContactEmailNoticeModalProps) {
  const headingId = useId();
  const bodyId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const canPortal = useCanPortal();
  useModalDialog({ open, onClose, panelRef });

  if (!canPortal) return null;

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
                {copy.demoBodyLead} <span className="text-text-primary break-words">{business.contactEmail}</span>{" "}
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
 * still works as a normal link, but a click (or middle-click) opens the
 * portfolio notice instead of the visitor's mail app.
 */
export function ContactEmailLink({ className = "text-ui text-accent hover:text-accent-hover" }: ContactEmailLinkProps) {
  const [open, setOpen] = useState(false);

  function openNotice(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setOpen(true);
  }

  // Middle-click fires auxclick, not click, and would still open the mail
  // app. Right-click (button 2) is left alone so the context menu still works.
  function handleAuxClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button === 1) openNotice(event);
  }

  return (
    <>
      <a
        href={`mailto:${business.contactEmail}`}
        onClick={openNotice}
        onAuxClick={handleAuxClick}
        aria-haspopup="dialog"
        className={className}
      >
        {business.contactEmail}
      </a>
      <ContactEmailNoticeModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
