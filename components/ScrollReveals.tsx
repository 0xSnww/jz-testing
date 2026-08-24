"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = "[data-reveal]";
const VISIBLE_VIEWPORT_RATIO = 0.9;

function prepareReveal(element: HTMLElement, observer: IntersectionObserver) {
  if (element.dataset.revealState) return;

  const bounds = element.getBoundingClientRect();
  const alreadyVisible = bounds.bottom > 0 && bounds.top < window.innerHeight * VISIBLE_VIEWPORT_RATIO;

  if (alreadyVisible) {
    element.dataset.revealInitial = "true";
    element.dataset.revealState = "visible";
    return;
  }

  element.dataset.revealState = "pending";
  observer.observe(element);
}

/**
 * Progressive, once-only reveals for editorial content. Markup remains visible
 * without JavaScript; only below-the-fold elements are prepared for motion, so
 * route heroes and content already in view never flash or disappear on mount.
 */
export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    document.documentElement.dataset.motionReveal = "ready";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.dataset.revealState = "visible";
          observer.unobserve(element);
        }
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12,
      },
    );

    const prepareCurrentRoute = () => {
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((element) => {
        if (reduceMotion.matches) {
          element.dataset.revealState = "visible";
          return;
        }
        prepareReveal(element, observer);
      });
    };

    const frame = window.requestAnimationFrame(prepareCurrentRoute);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
