"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

/* Safety net only. The exit is normally driven by `transitionend` on the panel;
   this fires when the transition is suppressed (reduced motion, transition: none)
   and no event would ever arrive. */
const EXIT_FALLBACK_MS = 240;

export function RouteOverlay({
  children,
  labelledBy,
  documentTitle,
  dismissOnBackdrop = true,
  onDismiss,
}: {
  children: React.ReactNode;
  labelledBy: string;
  documentTitle: string;
  dismissOnBackdrop?: boolean;
  onDismiss?: () => void;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    /* After a <Link> click the anchor still holds focus, so this captures the
       element to send focus back to on close. */
    const active = document.activeElement;
    openerRef.current =
      active instanceof HTMLElement && active !== document.body ? active : null;

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    /* showModal() autofocuses the first tabbable child (the close button).
       Focus the panel instead so the dialog name and heading are announced. */
    panelRef.current?.focus();

    return () => {
      if (exitTimer.current) clearTimeout(exitTimer.current);
    };
  }, []);

  /* Only the `children` slot contributes metadata, so a named parallel slot
     cannot set the title through `export const metadata`. Do it here and put
     the underlying page's title back on close. */
  useEffect(() => {
    const previous = document.title;
    document.title = documentTitle;
    return () => {
      document.title = previous;
    };
  }, [documentTitle]);

  const restoreFocus = useCallback(() => {
    const opener = openerRef.current;
    if (opener?.isConnected) {
      opener.focus({ preventScroll: true });
      return;
    }
    /* The opener is gone (its page unmounted). Park focus at the top of the
       document so tab order restarts predictably instead of at <body>. */
    document
      .querySelector<HTMLElement>(".skip-link")
      ?.focus({ preventScroll: true });
  }, []);

  const close = useCallback((immediate = false) => {
    if (closingRef.current) return;
    closingRef.current = true;

    const panel = panelRef.current;
    let finished = false;
    let handleTransitionEnd: ((event: TransitionEvent) => void) | null = null;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (exitTimer.current) clearTimeout(exitTimer.current);
      exitTimer.current = null;
      if (handleTransitionEnd) {
        panel?.removeEventListener("transitionend", handleTransitionEnd);
      }
      dialogRef.current?.close();
      restoreFocus();
      if (onDismiss) {
        onDismiss();
        return;
      }
      /* Interception implies a prior history entry, but never trust it. */
      if (window.history.length > 1) router.back();
      else router.replace("/");
    };

    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    setClosing(true);

    handleTransitionEnd = (event: TransitionEvent) => {
      /* Ignore transitions from media or controls inside the panel. The route
       should leave only when the panel's own exit has completed. */
      if (event.target === panel && event.propertyName === "opacity") finish();
    };

    panel?.addEventListener("transitionend", handleTransitionEnd);
    exitTimer.current = setTimeout(finish, EXIT_FALLBACK_MS);
  }, [onDismiss, restoreFocus, router]);

  return (
    <dialog
      className="route-overlay"
      ref={dialogRef}
      data-closing={closing ? "true" : "false"}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        close(true);
      }}
      onClick={(event) => {
        if (dismissOnBackdrop && event.target === event.currentTarget) close();
      }}
    >
      <div className="route-overlay-panel" ref={panelRef} tabIndex={-1}>
        <button
          className="route-overlay-close"
          type="button"
          onClick={() => close()}
          aria-label="Close and return"
        >
          <X aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
