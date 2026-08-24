"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
import { divisionContacts, divisionLabels } from "@/app/content-data";
import { templates, type TemplateSlug } from "@/app/division-data";

/* The bar stays transparent for the full hero, then becomes an opaque reading
   rail and gets out of the way while the reader continues down the page. */
const STUCK_FALLBACK = 77;
const HIDE_AFTER_STUCK = 54;
const SCROLL_DIRECTION_THRESHOLD = 10;

function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
  const menu = event.currentTarget.closest("details");
  window.requestAnimationFrame(() => menu?.removeAttribute("open"));
}

function useHeaderScrollState() {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    let frame = 0;
    let directionAnchorY = window.scrollY;
    const stuckBoundary = () => {
      const hero = document.querySelector<HTMLElement>(
        ".metric-division-hero, .metric-content-hero, .compact-hero",
      );
      if (!hero) return STUCK_FALLBACK;
      const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
      return Math.max(STUCK_FALLBACK, heroBottom - element.offsetHeight);
    };

    const apply = () => {
      frame = 0;
      const y = window.scrollY;
      const stuckAt = stuckBoundary();
      const stuck = y > stuckAt;
      /* An open menu owns the bar: it must not slide away underneath itself. */
      const menuOpen = Boolean(element.querySelector("details[open]"));
      let hidden = element.dataset.hidden === "true";

      if (!stuck || menuOpen) {
        hidden = false;
        directionAnchorY = y;
      } else if (y > stuckAt + HIDE_AFTER_STUCK && Math.abs(y - directionAnchorY) >= SCROLL_DIRECTION_THRESHOLD) {
        hidden = y > directionAnchorY;
        directionAnchorY = y;
      }

      element.dataset.stuck = String(stuck);
      element.dataset.hidden = String(hidden);
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return header;
}

/* A <details> menu stays open until its own summary is tapped again, which on a
   phone means the only way out is a second precise tap. Close it on an outside
   tap or Escape instead. */
function useDismissableMenus() {
  useEffect(() => {
    const openMenus = () =>
      Array.from(
        document.querySelectorAll<HTMLDetailsElement>(
          "details.mobile-menu[open], details.template-mobile-menu[open]",
        ),
      );

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      for (const menu of openMenus()) {
        if (!menu.contains(target)) menu.removeAttribute("open");
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      for (const menu of openMenus()) {
        menu.removeAttribute("open");
        menu.querySelector("summary")?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);
}

function divisionLinks(division: TemplateSlug) {
  const base = `/${division}`;
  const links = [
    { label: "Overview", href: base },
    { label: "Capabilities", href: `${base}#capabilities` },
  ];

  if (templates[division].record) links.push({ label: "Projects", href: `${base}#record` });
  links.push({ label: "About", href: `${base}#about` });
  return links;
}

export function DivisionHeader({ division }: { division: TemplateSlug }) {
  useDismissableMenus();
  const header = useHeaderScrollState();
  const links = divisionLinks(division);
  const contact = divisionContacts[division];

  return (
    <header className="template-header" ref={header} data-stuck="false" data-hidden="false">
      <Link className="template-brand" href="/" aria-label="Return to JZ Group">
        <span className="template-brand-mark" aria-hidden="true">
          <Image className="brand-logo-light" src="/media/brand-logo.webp" alt="" width={377} height={265} priority sizes="146px" />
          <Image className="brand-logo-dark" src="/media/brand-logo.webp" alt="" width={377} height={265} priority sizes="146px" />
        </span>
        <span className="template-brand-copy"><strong>{divisionLabels[division]}</strong><small>{templates[division].legalName}</small></span>
      </Link>
      <nav aria-label={`${divisionLabels[division]} navigation`}>
        {links.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
      </nav>
      <a className="template-header-cta" href={`/contact?division=${division}`}>Send a scope</a>
      <details className="template-mobile-menu">
        <summary aria-label="Open menu">Menu</summary>
        <nav aria-label={`${divisionLabels[division]} mobile navigation`}>
          {links.map((item) => <Link href={item.href} key={item.href} onClick={closeMobileMenu}>{item.label}</Link>)}
          <a href={`/contact?division=${division}`} onClick={closeMobileMenu}>Contact</a>
          <a href={`mailto:${contact.email}`} onClick={closeMobileMenu}>{contact.email}</a>
        </nav>
      </details>
    </header>
  );
}
