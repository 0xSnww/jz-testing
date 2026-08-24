"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { featuredProjects } from "@/app/data";
import { displayHeading } from "@/app/display-text";
import { ArrowGlyph } from "@/components/ArrowGlyph";

type FeaturedProject = (typeof featuredProjects)[number];
const DIALOG_CLOSE_FALLBACK_MS = 240;

/* Company and role are the two facts a GC gets evaluated on, so they belong on
   the tile itself rather than only inside the dialog. */
function tileMeta(project: FeaturedProject) {
  const find = (label: string) =>
    project.facts.find(([key]) => key === label)?.[1];
  return [find("Company"), find("Role")].filter(Boolean).join(" · ");
}

function Tile({
  project,
  onOpen,
}: {
  project: FeaturedProject;
  onOpen: (project: FeaturedProject, opener: HTMLButtonElement) => void;
}) {
  return (
    <button
      className="project-tile"
      onClick={(event) => onOpen(project, event.currentTarget)}
      type="button"
      aria-label={`Open ${project.title} project summary`}
    >
      <span className="project-tile-media">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, (max-width: 1180px) 50vw, 30vw"
          style={{ objectPosition: project.imagePosition }}
        />
      </span>
      <span className="project-tile-meta">{tileMeta(project)}</span>
      <strong className="project-tile-title">{project.title}</strong>
      <ArrowGlyph />
    </button>
  );
}

export function ProjectGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closingRef = useRef(false);
  const [active, setActive] = useState<FeaturedProject | null>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    if (active && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [active]);

  const openProject = (project: FeaturedProject, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    closingRef.current = false;
    setActive(project);
  };

  const closeProject = (immediate = false) => {
    const dialog = dialogRef.current;
    if (!dialog || closingRef.current) return;
    closingRef.current = true;

    let finished = false;
    let handleTransitionEnd: ((event: TransitionEvent) => void) | null = null;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (closeTimer.current) clearTimeout(closeTimer.current);
      closeTimer.current = null;
      if (handleTransitionEnd) {
        dialog.removeEventListener("transitionend", handleTransitionEnd);
      }
      dialog.close();
      setActive(null);
      setClosing(false);
      closingRef.current = false;
      openerRef.current?.focus({ preventScroll: true });
    };

    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    setClosing(true);
    handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === dialog && event.propertyName === "opacity") finish();
    };

    dialog.addEventListener("transitionend", handleTransitionEnd);
    closeTimer.current = setTimeout(finish, DIALOG_CLOSE_FALLBACK_MS);
  };

  return (
    <>
      {/* The first record is the feature; the rest sit beside it in a two-column
          field on desktop and become a partially visible rail on compact
          widths, so the carousel is legible instead of hiding off-screen
          behind a full-width card. */}
      <div className="project-grid">
        <Tile project={featuredProjects[0]} onOpen={openProject} />
        <div className="project-rail">
          {featuredProjects.slice(1).map((project) => (
            <Tile project={project} onOpen={openProject} key={project.index} />
          ))}
        </div>
      </div>

      <dialog
        className="project-dialog"
        data-closing={closing ? "true" : "false"}
        onCancel={(event) => { event.preventDefault(); closeProject(true); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeProject(); }}
        ref={dialogRef}
      >
        {active ? (
          <div className="project-dialog-shell">
            <button className="project-dialog-close" onClick={() => closeProject()} type="button" aria-label="Close project preview">
              <X aria-hidden="true" />
            </button>
            <div className="project-dialog-media">
              <Image
                src={active.image}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 58vw"
                style={{ objectPosition: active.imagePosition }}
              />
            </div>
            <article className="project-dialog-copy">
              <h2>{displayHeading(active.title)}</h2>
              <p>{active.summary}</p>
              <dl>
                {active.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
              <a className="project-dialog-link" href={active.href}>
                View project details <ArrowGlyph />
              </a>
            </article>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
