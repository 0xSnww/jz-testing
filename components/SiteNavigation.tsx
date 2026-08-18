"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { useEffect, type MouseEvent } from "react";
import { divisionContacts, divisionLabels } from "@/app/content-data";
import type { TemplateSlug } from "@/app/templates/template-data";

const groupLinks = [
  { label: "Companies", href: "/#companies" },
  { label: "Expertise", href: "/demolition" },
  { label: "Projects", href: "/projects" },
  { label: "Safety", href: "/safety" },
  { label: "About", href: "/about" },
];

function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
  const menu = event.currentTarget.closest("details");
  window.requestAnimationFrame(() => menu?.removeAttribute("open"));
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

function Brand({ href = "/#top" }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="JZ Group home">
      <Image src="/media/brand-logo.webp" alt="JZ Group" width={164} height={82} priority sizes="112px" />
    </a>
  );
}

function GroupNavigationLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  if (href.startsWith("/#")) return <a href={href} onClick={onClick}>{label}</a>;
  return <Link href={href} onClick={onClick}>{label}</Link>;
}

export function GroupHeader() {
  useDismissableMenus();

  return (
    <header className="site-header">
      <Brand />
      <nav className="desktop-nav" aria-label="Primary navigation">
        {groupLinks.map((item) => (
          <GroupNavigationLink href={item.href} label={item.label} key={item.href} />
        ))}
      </nav>
      <div className="header-actions">
        <a className="header-phone" href="tel:+13057932984"><Phone aria-hidden="true" size={14} />(305) 793-2984</a>
        <Link className="header-contact" href="/contact">Send a scope <ArrowUpRight aria-hidden="true" size={15} /></Link>
      </div>
      <details className="mobile-menu">
        <summary>Menu</summary>
        <nav aria-label="Mobile navigation">
          {groupLinks.map((item) => (
            <GroupNavigationLink
              href={item.href}
              label={item.label}
              key={item.href}
              onClick={closeMobileMenu}
            />
          ))}
          <a href="tel:+13057932984" onClick={closeMobileMenu}>(305) 793-2984</a>
          <Link href="/contact" onClick={closeMobileMenu}>Send a scope</Link>
        </nav>
      </details>
    </header>
  );
}

function divisionLinks(division: TemplateSlug) {
  const base = `/${division}`;
  const links = [
    { label: "Overview", href: base },
    { label: "Capabilities", href: `${base}#capabilities` },
  ];

  if (division !== "waste-management") links.push({ label: "Projects", href: `${base}/projects` });
  links.push({ label: "About", href: `${base}/about` });
  if (division !== "development") links.push({ label: "Team", href: `${base}/team` });
  return links;
}

export function DivisionHeader({ division }: { division: TemplateSlug }) {
  useDismissableMenus();
  const links = divisionLinks(division);
  const contact = divisionContacts[division];

  return (
    <header className="template-header">
      <Link className="template-brand" href="/" aria-label="Return to JZ Group">
        <Image src="/media/brand-logo.webp" alt="JZ Group" width={88} height={56} priority />
        <span><strong>{divisionLabels[division]}</strong><small>Part of JZ Group</small></span>
      </Link>
      <nav aria-label={`${divisionLabels[division]} navigation`}>
        {links.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
      </nav>
      <Link className="template-header-cta" href={`/${division}/contact`}>Send a scope <ArrowUpRight aria-hidden="true" size={15} /></Link>
      <details className="template-mobile-menu">
        <summary>Menu</summary>
        <nav aria-label={`${divisionLabels[division]} mobile navigation`}>
          {links.map((item) => <Link href={item.href} key={item.href} onClick={closeMobileMenu}>{item.label}</Link>)}
          <Link href={`/${division}/contact`} onClick={closeMobileMenu}>Contact</Link>
          <a href={`mailto:${contact.email}`} onClick={closeMobileMenu}>{contact.email}</a>
        </nav>
      </details>
    </header>
  );
}
