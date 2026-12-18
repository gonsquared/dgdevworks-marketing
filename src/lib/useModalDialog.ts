"use client";

import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** The page regions a sitewide modal hides from keyboard and screen readers. */
const BACKGROUND_LANDMARK_IDS = ["site-header-content", "main-content", "site-footer-content"];

/**
 * Open dialogs, innermost last. Only the top one answers Escape and Tab, so a
 * dialog opened from inside another (the contact-email notice inside the
 * privacy policy) closes alone and owns the focus trap while it's up.
 */
const openDialogs: object[] = [];

export interface UseModalDialogOptions {
  open: boolean;
  onClose: () => void;
  panelRef: RefObject<HTMLElement | null>;
  /** Focused on open; defaults to the first focusable element in the panel. */
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Shared mechanics for the site's modal dialogs: while open it locks body
 * scroll, inerts and aria-hides the background landmarks, moves focus into
 * the panel, closes on Escape, traps Tab, and on close returns focus to
 * whatever had it before. Each dialog keeps its own markup, backdrop click
 * and animation.
 */
export function useModalDialog({ open, onClose, panelRef, initialFocusRef }: UseModalDialogOptions) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const token = {};
    openDialogs.push(token);

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Only touch landmarks not already inerted, so closing a nested dialog
    // leaves the page behind the outer one inert.
    const inerted = BACKGROUND_LANDMARK_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null && !el.hasAttribute("inert")
    );
    for (const el of inerted) {
      el.setAttribute("inert", "");
      el.setAttribute("aria-hidden", "true");
    }

    function focusableInPanel(): HTMLElement[] {
      if (!panelRef.current) return [];
      return Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null
      );
    }

    (initialFocusRef?.current ?? focusableInPanel()[0])?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (openDialogs[openDialogs.length - 1] !== token) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = focusableInPanel();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      openDialogs.splice(openDialogs.indexOf(token), 1);
      document.body.style.overflow = previousOverflow;
      for (const el of inerted) {
        el.removeAttribute("inert");
        el.removeAttribute("aria-hidden");
      }
      const restoreTarget =
        previousActiveElement && document.contains(previousActiveElement) ? previousActiveElement : document.body;
      restoreTarget.focus();
    };
  }, [open, panelRef, initialFocusRef]);
}

function subscribeNever() {
  return () => {};
}

/**
 * False during server render and hydration, true after. Portalled dialogs
 * wait for it so the server and first client render match, and once true they
 * stay mounted, which lets AnimatePresence play their exit animation.
 */
export function useCanPortal(): boolean {
  return useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  );
}
