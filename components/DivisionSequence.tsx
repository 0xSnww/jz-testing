"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowGlyph } from "@/components/ArrowGlyph";
import { divisions } from "@/app/data";
import { templates, type TemplateSlug } from "@/app/division-data";
import { DivisionOverlay } from "@/components/DivisionOverlay";
import { RouteOverlay } from "@/components/RouteOverlay";

const CARD_COUNT = divisions.length;

/* Four cards rise into one shared stack, dim as the next company arrives, and
   then fan into a complete operating-group view. The shorter timeline keeps
   the choreography deliberate without turning the section into a long detour. */
const HEADER_DURATION = 0.8;
const ENTRANCE_OFFSET = 0.4;
const ENTRANCE_DURATION = 0.82;
const STACK_OFFSET = 0.55;
const STACK_DURATION = 0.52;
const SPREAD_START = CARD_COUNT + 0.75;
const SPREAD_TRIGGER_T = 4.5;
const FINAL_HOLD_DURATION = 0.75;
const TIMELINE_END = SPREAD_TRIGGER_T + FINAL_HOLD_DURATION;
const SPREAD_THRESHOLD = SPREAD_TRIGGER_T / TIMELINE_END;
const SPREAD_ANIM_MS = 520;
const SCROLL_UNIT_SVH = 34;
const SCROLL_DAMPING = 0.18;
const SETTLE_EPSILON = 0.0004;

const divisionCardImage: Record<string, string> = {
  demolition: "/media/jzg/mob-pompano-demolition.webp",
  construction: "/media/jzg/division-construction.webp",
  "waste-management": "/media/jzg/division-waste.webp",
  development: "/media/development/workforce-housing-kitchen.webp",
};

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, progress: number) =>
  from + (to - from) * progress;
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

type SpreadTarget = { x: number; y: number; scale: number };

type StackLayout = {
  enterY: number;
  targets: SpreadTarget[];
};

function DivisionCardAction({
  name,
  onOpen,
}: {
  name: string;
  onOpen: () => void;
}) {
  const touchStart = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const handledTouch = useRef(false);
  const clearHandledTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (clearHandledTimer.current) clearTimeout(clearHandledTimer.current);
  }, []);

  return (
    <button
      type="button"
      className="division-card-link"
      onPointerDown={(event) => {
        if (event.pointerType !== "touch") return;
        touchStart.current = {
          pointerId: event.pointerId,
          x: event.clientX,
          y: event.clientY,
        };
      }}
      onPointerCancel={() => {
        touchStart.current = null;
      }}
      onPointerUp={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || start.pointerId !== event.pointerId) return;

        const distance = Math.hypot(event.clientX - start.x, event.clientY - start.y);
        if (distance > 10) return;

        /* A horizontal touch rail can consume the first native click while it
           is settling. Open on a deliberate tap's pointer-up instead, but
           preserve swipe cancellation through the movement threshold above. */
        handledTouch.current = true;
        onOpen();
        if (clearHandledTimer.current) clearTimeout(clearHandledTimer.current);
        clearHandledTimer.current = setTimeout(() => {
          handledTouch.current = false;
          clearHandledTimer.current = null;
        }, 500);
      }}
      onClick={(event) => {
        if (handledTouch.current) {
          event.preventDefault();
          handledTouch.current = false;
          return;
        }
        onOpen();
      }}
    >
      Learn more
      <span className="sr-only"> about {name}</span>
      <ArrowGlyph />
    </button>
  );
}

function stackedState(index: number, t: number) {
  let scale = 1;
  let overlay = 0;

  for (let nextIndex = index + 1; nextIndex < CARD_COUNT; nextIndex += 1) {
    const progress = clamp((t - (nextIndex + STACK_OFFSET)) / STACK_DURATION);
    scale = lerp(
      scale,
      Math.max(0.625, 1 - 0.125 * (nextIndex - index)),
      progress,
    );
    overlay = lerp(
      overlay,
      Math.min(0.72, 0.24 * (nextIndex - index)),
      progress,
    );
  }

  return { scale, overlay };
}

export function DivisionSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const layoutRef = useRef<StackLayout | null>(null);
  const isNearViewportRef = useRef(false);
  const targetRef = useRef(0);
  const progressRef = useRef(0);
  const frameRef = useRef(0);
  const spreadRef = useRef(0);
  const spreadTriggeredRef = useRef(false);
  const spreadAnimRef = useRef({ from: 0, to: 0, start: 0 });

  /* Static is the progressive-enhancement default: the companies remain
     readable without JavaScript, on compact screens, and for reduced motion. */
  const [isStatic, setIsStatic] = useState(true);
  const [openDivision, setOpenDivision] = useState<TemplateSlug | null>(null);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    const card = cardRefs.current[0];
    if (!stage || !card) return;

    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    const gap = stageWidth < 900 ? 14 : 20;
    const fanInset = stageWidth < 900 ? 0 : 16;

    const rowScale = Math.min(
      1,
      (stageWidth - fanInset * 2 - (CARD_COUNT - 1) * gap) /
        (CARD_COUNT * cardWidth),
      (stageHeight * 0.96) / cardHeight,
    );

    let targets: SpreadTarget[];
    if (rowScale >= 0.5) {
      targets = divisions.map((_, index) => ({
        x: (index - (CARD_COUNT - 1) / 2) * (cardWidth * rowScale + gap),
        y: 0,
        scale: rowScale,
      }));
    } else {
      const gridScale = Math.min(
        1,
        (stageWidth - gap) / (2 * cardWidth),
        (stageHeight * 0.96 - gap) / (2 * cardHeight),
      );
      targets = divisions.map((_, index) => ({
        x: ((index % 2) - 0.5) * (cardWidth * gridScale + gap),
        y: (Math.floor(index / 2) - 0.5) * (cardHeight * gridScale + gap),
        scale: gridScale,
      }));
    }

    layoutRef.current = {
      enterY: window.innerHeight * 0.55 + cardHeight,
      targets,
    };
  }, []);

  const applyFrame = useCallback((t: number) => {
    const layout = layoutRef.current;
    if (!layout) return;

    const viewportHeight = window.innerHeight;
    const header = headerRef.current;
    if (header) {
      const headerProgress = clamp(t / HEADER_DURATION);
      const transform = `translate3d(0, ${lerp(viewportHeight * 0.18, 0, headerProgress)}px, 0) scale(${lerp(1, 0.9, headerProgress)})`;
      if (header.style.transform !== transform) header.style.transform = transform;
    }

    const spreadProgress = spreadRef.current;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const target = layout.targets[index];
      if (!target) return;

      const entranceProgress = clamp(
        (t - (index + ENTRANCE_OFFSET)) / ENTRANCE_DURATION,
      );
      const stacked = stackedState(index, Math.min(t, SPREAD_START));
      const x = lerp(0, target.x, spreadProgress);
      const y = lerp(
        lerp(layout.enterY, 0, entranceProgress),
        target.y,
        spreadProgress,
      );
      const rotateX = lerp(82, 0, entranceProgress);
      const translateZ = lerp(620, 0, entranceProgress);
      const scale = lerp(stacked.scale, target.scale, spreadProgress);
      const transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) perspective(1200px) translateZ(${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`;
      if (card.style.transform !== transform) card.style.transform = transform;

      const originY = lerp(entranceProgress < 1 ? 100 : -20, 50, spreadProgress);
      const transformOrigin = `50% ${originY}%`;
      if (card.style.transformOrigin !== transformOrigin) {
        card.style.transformOrigin = transformOrigin;
      }

      const overlay = overlayRefs.current[index];
      if (overlay) {
        const opacity = String(lerp(stacked.overlay, 0, spreadProgress));
        if (overlay.style.opacity !== opacity) overlay.style.opacity = opacity;
      }
    });
  }, []);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = window.matchMedia("(max-width: 719px), (max-height: 500px)");
    let frame = 0;

    const syncLayoutMode = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setIsStatic(reducedMotionQuery.matches || compactQuery.matches);
      });
    };

    syncLayoutMode();
    reducedMotionQuery.addEventListener("change", syncLayoutMode);
    compactQuery.addEventListener("change", syncLayoutMode);
    return () => {
      reducedMotionQuery.removeEventListener("change", syncLayoutMode);
      compactQuery.removeEventListener("change", syncLayoutMode);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (isStatic) {
      if (headerRef.current) headerRef.current.style.transform = "";
      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.transform = "";
        card.style.transformOrigin = "";
      });
      overlayRefs.current.forEach((overlay) => {
        if (overlay) overlay.style.opacity = "";
      });
      return;
    }

    function tick() {
      frameRef.current = 0;
      const target = targetRef.current;
      const delta = target - progressRef.current;
      const animation = spreadAnimRef.current;
      const animationProgress = clamp(
        (performance.now() - animation.start) / SPREAD_ANIM_MS,
      );
      spreadRef.current = lerp(
        animation.from,
        animation.to,
        easeInOutCubic(animationProgress),
      );

      const settled = Math.abs(delta) < SETTLE_EPSILON;
      if (settled) progressRef.current = target;
      else progressRef.current += delta * SCROLL_DAMPING;

      applyFrame(progressRef.current * TIMELINE_END);
      if (!settled || animationProgress < 1) {
        frameRef.current = window.requestAnimationFrame(tick);
      }
    }

    function syncTarget(force = false) {
      if (!force && !isNearViewportRef.current) return;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const target = clamp(-rect.top / (rect.height - window.innerHeight));
      const triggered = target >= SPREAD_THRESHOLD;
      const targetChanged = Math.abs(target - targetRef.current) >= SETTLE_EPSILON;
      const spreadChanged = triggered !== spreadTriggeredRef.current;
      if (!force && !targetChanged && !spreadChanged) return;

      targetRef.current = target;
      if (spreadChanged) {
        spreadTriggeredRef.current = triggered;
        spreadAnimRef.current = {
          from: spreadRef.current,
          to: triggered ? 1 : 0,
          start: performance.now(),
        };
      }

      if (!frameRef.current) frameRef.current = window.requestAnimationFrame(tick);
    }

    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      measure();
      syncTarget(true);
    };

    measure();
    const section = sectionRef.current;
    if (section) {
      const rect = section.getBoundingClientRect();
      const target = clamp(-rect.top / (rect.height - window.innerHeight));
      targetRef.current = target;
      progressRef.current = target;
      spreadTriggeredRef.current = target >= SPREAD_THRESHOLD;
      spreadRef.current = spreadTriggeredRef.current ? 1 : 0;
      spreadAnimRef.current = {
        from: spreadRef.current,
        to: spreadRef.current,
        start: 0,
      };
      applyFrame(progressRef.current * TIMELINE_END);
    }

    const animatedSection = sectionRef.current;
    let sectionObserver: IntersectionObserver | null = null;
    if (animatedSection && "IntersectionObserver" in window) {
      sectionObserver = new IntersectionObserver(
        ([entry]) => {
          const isNear = entry?.isIntersecting ?? false;
          isNearViewportRef.current = isNear;
          animatedSection.classList.toggle("is-active", isNear);
          if (isNear) {
            measure();
            syncTarget(true);
          }
        },
        { rootMargin: "100% 0px 100%" },
      );
      sectionObserver.observe(animatedSection);
    } else if (animatedSection) {
      isNearViewportRef.current = true;
      animatedSection.classList.add("is-active");
    }

    const handleScroll = () => syncTarget();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      sectionObserver?.disconnect();
      animatedSection?.classList.remove("is-active");
      isNearViewportRef.current = false;
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
    };
  }, [applyFrame, isStatic, measure]);

  const overlayData = openDivision ? templates[openDivision] : null;

  return (
    <>
      <section
      ref={sectionRef}
      className={`division-stack${isStatic ? " division-stack--static" : ""}`}
      id="companies"
      data-motion={isStatic ? "static" : "stack"}
      style={isStatic ? undefined : { height: `${(TIMELINE_END + 1) * SCROLL_UNIT_SVH}svh` }}
      aria-labelledby="division-stack-title"
    >
      <span className="anchor-target" id="capabilities" aria-hidden="true" />
      <span className="anchor-target" id="group" aria-hidden="true" />
      <div className="division-stack-pin">
        <header className="division-stack-heading" ref={headerRef}>
          <h2 id="division-stack-title">One general contractor, four in-house companies</h2>
          <p>Each company arrives as its own capability, then resolves into one coordinated operating group.</p>
        </header>

        <div className="division-card-deck" ref={stageRef}>
          {divisions.map((division, index) => (
            <article
              className="division-stack-card"
              key={division.name}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              style={{ zIndex: index + 1 }}
            >
              <div className="division-card-media">
                <Image
                  src={divisionCardImage[division.slug]}
                  alt={`${division.name} field operations`}
                  fill
                  sizes="(max-width: 719px) 90vw, 450px"
                />
                <div className="division-card-shade" aria-hidden="true" />
                <h3>{division.name}</h3>
              </div>
              <p className="division-card-copy">{division.description}</p>
              <DivisionCardAction
                name={division.name}
                onOpen={() => setOpenDivision(division.slug as TemplateSlug)}
              />
              <div
                className="division-card-overlay"
                aria-hidden="true"
                ref={(element) => {
                  overlayRefs.current[index] = element;
                }}
              />
            </article>
          ))}
        </div>
      </div>
      </section>
      {overlayData ? (
        <RouteOverlay
          labelledBy={`fan-overlay-title-${overlayData.slug}`}
          documentTitle={`${overlayData.name} | JZ Group`}
          onDismiss={() => setOpenDivision(null)}
        >
          <DivisionOverlay
            data={overlayData}
            titleId={`fan-overlay-title-${overlayData.slug}`}
          />
        </RouteOverlay>
      ) : null}
    </>
  );
}
