"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Mail, Menu, Phone, Search, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type RefObject } from "react";
import {
  featuredProjectNavigation,
  primaryNavigation,
  utilityNavigation,
  type NavigationFeature,
  type NavigationLink,
  type PrimaryNavigationItem,
} from "@/app/navigation-data";
import { groupPages } from "@/app/content-data";
import { ArrowGlyph } from "@/components/ArrowGlyph";
import { ContentOverlay } from "@/components/ContentOverlay";
import { RouteOverlay } from "@/components/RouteOverlay";

const STUCK_FALLBACK = 77;
const HIDE_AFTER_STUCK = 54;
const SCROLL_DIRECTION_THRESHOLD = 10;
const GLOBAL_MENU_EXIT_FALLBACK_MS = 240;

function useHeaderScrollState(menuOpen: boolean) {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    let frame = 0;
    let directionAnchorY = window.scrollY;
    const stuckBoundary = () => {
      const hero = document.querySelector<HTMLElement>(
        ".compact-hero, .metric-division-hero, .metric-content-hero",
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
  }, [menuOpen]);

  return header;
}

function NavigationAnchor({ link, className, onClick }: {
  link: NavigationLink;
  className?: string;
  onClick?: () => void;
}) {
  const content = (
    <>
      {link.label}
      {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );

  if (!link.external && link.href.startsWith("/")) {
    return <Link className={className} href={link.href} onClick={onClick} scroll={false}>{content}</Link>;
  }

  return (
    <a
      className={className}
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noreferrer" : undefined}
      onClick={onClick}
    >
      {content}
    </a>
  );
}

function FeaturedNavigationCard({ feature, onClick }: { feature: NavigationFeature; onClick?: () => void }) {
  return (
    <Link className="mega-nav-feature" href={feature.href} scroll={false} onClick={onClick}>
      <span className="mega-nav-feature-media">
        <Image src={feature.image} alt={feature.imageAlt} fill sizes="320px" />
      </span>
      <span className="mega-nav-feature-copy">
        <small>{feature.eyebrow}</small>
        <strong>{feature.title}</strong>
        {feature.description ? <span>{feature.description}</span> : null}
        <span className="mega-nav-feature-action">Learn more <ArrowGlyph /></span>
      </span>
    </Link>
  );
}

function MegaNavigationPanel({ item }: { item: PrimaryNavigationItem }) {
  if (!item.groups?.length) return null;

  return (
    <div className="mega-nav-panel" id={`mega-nav-${item.label.toLowerCase().replaceAll(" ", "-")}`}>
      <div className="mega-nav-intro">
        <Link href={item.href} scroll={false}><h2>{item.intro?.title ?? item.label}</h2></Link>
        {item.intro?.description ? <p>{item.intro.description}</p> : null}
        {item.intro?.cta ? (
          <NavigationAnchor link={item.intro.cta} className="mega-nav-cta" />
        ) : null}
      </div>
      <div className="mega-nav-groups">
        {item.groups.map((group) => (
          <section key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.links.map((link) => <li key={`${group.title}-${link.href}-${link.label}`}><NavigationAnchor link={link} /></li>)}
            </ul>
          </section>
        ))}
      </div>
      {item.feature ? <FeaturedNavigationCard feature={item.feature} /> : null}
    </div>
  );
}

function GlobalMenu({ onClose, onContact, trigger }: {
  onClose: () => void;
  onContact: () => void;
  trigger: RefObject<HTMLButtonElement | null>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closingRef = useRef(false);
  const [expanded, setExpanded] = useState<string[]>([primaryNavigation[0].label]);
  const [query, setQuery] = useState("");
  const [closing, setClosing] = useState(false);

  const allLinks = useMemo(() => {
    const links: NavigationLink[] = [];
    for (const item of primaryNavigation) {
      links.push({ label: item.label, href: item.href, description: item.description });
      for (const group of item.groups ?? []) links.push(...group.links);
    }
    links.push(...utilityNavigation);
    const uniqueLinks = new Map<string, NavigationLink>();
    for (const link of links) {
      const labelKey = link.label.trim().toLocaleLowerCase();
      if (!uniqueLinks.has(labelKey)) uniqueLinks.set(labelKey, link);
    }
    return [...uniqueLinks.values()];
  }, []);

  const results = query.trim()
    ? allLinks.filter((link) => `${link.label} ${link.description ?? ""}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 8)
    : [];

  const finishClose = useCallback((restoreTrigger = true) => {
    if (exitTimer.current) clearTimeout(exitTimer.current);
    exitTimer.current = null;
    dialogRef.current?.close();
    onClose();
    if (restoreTrigger) {
      requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
    }
  }, [onClose, trigger]);

  const close = useCallback((immediate = false) => {
    if (closingRef.current) return;
    closingRef.current = true;

    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishClose();
      return;
    }

    setClosing(true);
    const dialog = dialogRef.current;
    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== dialog || event.propertyName !== "opacity") return;
      dialog?.removeEventListener("transitionend", handleTransitionEnd);
      finishClose();
    };
    dialog?.addEventListener("transitionend", handleTransitionEnd);
    exitTimer.current = setTimeout(() => {
      dialog?.removeEventListener("transitionend", handleTransitionEnd);
      finishClose();
    }, GLOBAL_MENU_EXIT_FALLBACK_MS);
  }, [finishClose]);

  const closeImmediately = useCallback(() => close(true), [close]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      if (exitTimer.current) clearTimeout(exitTimer.current);
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (results[0]) window.location.assign(results[0].href);
  };

  return (
    <dialog
      className="global-menu"
      ref={dialogRef}
      data-closing={closing ? "true" : "false"}
      aria-label="Global navigation"
      onCancel={(event) => {
        event.preventDefault();
        closeImmediately();
      }}
    >
      <header className="global-menu-header">
        <Link className="global-menu-brand" href="/" aria-label="JZ Group home" onClick={closeImmediately}>
          <Image src="/media/brand-logo.webp" alt="JZ Group" width={377} height={265} priority />
        </Link>
        <form className="global-menu-search" role="search" onSubmit={submitSearch}>
          <label htmlFor="global-navigation-search">Type to search</label>
          <div><Search aria-hidden="true" size={19} /><input id="global-navigation-search" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
        </form>
        <button className="global-menu-contact" type="button" onClick={onContact}>Contact Us</button>
        <button className="global-menu-close" type="button" onClick={() => close()} ref={closeRef} aria-label="Close global menu"><X aria-hidden="true" /></button>
      </header>

      <div className="global-menu-body">
        <div className="global-menu-navigation">
          {results.length ? (
            <section className="global-menu-results" aria-live="polite">
              <h2>Search results</h2>
              <ul>{results.map((link) => <li key={`result-${link.href}-${link.label}`}><NavigationAnchor link={link} onClick={closeImmediately} /></li>)}</ul>
            </section>
          ) : (
            primaryNavigation.map((item) => {
              const isExpanded = expanded.includes(item.label);
              const panelId = `global-menu-section-${item.label.toLowerCase().replaceAll(" ", "-")}`;
              return (
                <section className="global-menu-section" key={item.label}>
                  <div className="global-menu-section-heading">
                    <Link href={item.href} onClick={closeImmediately} scroll={false}>{item.label}</Link>
                    {item.groups?.length ? (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() => setExpanded((current) => isExpanded ? current.filter((label) => label !== item.label) : [...current, item.label])}
                      >
                        <span className="sr-only">{isExpanded ? "Collapse" : "Expand"} {item.label}</span>
                        <ChevronDown aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                  {item.groups?.length ? (
                    <div className="global-menu-section-content" id={panelId} hidden={!isExpanded}>
                      {item.groups.map((group) => (
                        <div key={group.title}>
                          <h3>{group.title}</h3>
                          <ul>{group.links.map((link) => <li key={`${item.label}-${group.title}-${link.href}-${link.label}`}><NavigationAnchor link={link} onClick={closeImmediately} /></li>)}</ul>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </section>
              );
            })
          )}
        </div>

        <aside className="global-menu-aside">
          <FeaturedNavigationCard feature={featuredProjectNavigation} onClick={closeImmediately} />
          <nav aria-label="Utility navigation">
            {utilityNavigation.map((link) => <NavigationAnchor link={link} key={link.href} onClick={closeImmediately} />)}
          </nav>
        </aside>
      </div>

      <footer className="global-menu-footer">
        <a href="mailto:estimating@jzconstruction.com"><Mail aria-hidden="true" size={18} /> estimating@jzconstruction.com</a>
        <a href="tel:+13057932984"><Phone aria-hidden="true" size={18} /> (305) 793-2984</a>
        <span>South Florida</span>
      </footer>
    </dialog>
  );
}

export function GroupHeader() {
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [layer, setLayer] = useState<"menu" | "contact" | null>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const contactTrigger = useRef<HTMLButtonElement>(null);
  const header = useHeaderScrollState(Boolean(activeMega || layer));

  useEffect(() => {
    const closeMega = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveMega(null);
    };
    document.addEventListener("keydown", closeMega);
    return () => document.removeEventListener("keydown", closeMega);
  }, []);

  const closeContact = useCallback(() => {
    setLayer(null);
    requestAnimationFrame(() => contactTrigger.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <>
      <header className="site-header" ref={header} data-stuck="false" data-hidden="false" data-layer-open={Boolean(layer)}>
        <Link className="brand" href="/#top" aria-label="JZ Group home">
          <span className="brand-mark" aria-hidden="true">
            <Image className="brand-logo-light" src="/media/brand-logo.webp" alt="" fill priority sizes="(max-width: 1024px) 82px, 100px" />
            <Image className="brand-logo-dark" src="/media/brand-logo.webp" alt="" fill priority sizes="(max-width: 1024px) 82px, 100px" />
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {primaryNavigation.map((item) => {
            const hasPanel = Boolean(item.groups?.length);
            const isOpen = activeMega === item.label;
            return (
              <div
                className="primary-nav-item"
                data-open={isOpen}
                key={item.label}
                onMouseEnter={() => {
                  if (hasPanel) setActiveMega(item.label);
                }}
                onMouseLeave={() => setActiveMega(null)}
                onFocus={() => hasPanel && setActiveMega(item.label)}
                onBlur={(event) => {
                  if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setActiveMega(null);
                }}
              >
                <Link
                  className="primary-nav-link"
                  href={item.href}
                  scroll={false}
                  aria-haspopup={hasPanel ? "true" : undefined}
                  aria-expanded={hasPanel ? isOpen : undefined}
                  aria-controls={hasPanel ? `mega-nav-${item.label.toLowerCase().replaceAll(" ", "-")}` : undefined}
                >
                  {item.label}
                </Link>
                {hasPanel ? <MegaNavigationPanel item={item} /> : null}
              </div>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            className="header-menu-trigger"
            type="button"
            ref={menuTrigger}
            aria-haspopup="dialog"
            aria-expanded={layer === "menu"}
            onClick={() => {
              setActiveMega(null);
              setLayer("menu");
            }}
          >
            <Menu aria-hidden="true" />
            <span className="sr-only">Open global menu</span>
          </button>
          <button
            className="header-contact"
            type="button"
            ref={contactTrigger}
            onClick={() => {
              setActiveMega(null);
              setLayer("contact");
            }}
          >
            Contact Us
          </button>
        </div>
      </header>

      {layer === "menu" ? (
        <GlobalMenu
          trigger={menuTrigger}
          onClose={() => setLayer(null)}
          onContact={() => setLayer("contact")}
        />
      ) : null}

      {layer === "contact" ? (
        <RouteOverlay
          labelledBy="global-contact-title"
          documentTitle="Contact JZ Group"
          dismissOnBackdrop={false}
          onDismiss={closeContact}
        >
          <ContentOverlay data={groupPages.contact} titleId="global-contact-title" />
        </RouteOverlay>
      ) : null}
    </>
  );
}
