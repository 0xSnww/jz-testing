"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { divisions } from "@/app/data";

const CARD_COUNT = divisions.length;

// Timeline values ported from the final-testing card stack. Cards fly in
// from below, compact into a dimmed stack, pause, then fan out together.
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
const SPREAD_ANIM_MS = 620;
const SCROLL_GATE_MS = 360;
const SCROLL_UNIT_SVH = 72;
const GATE_RESET_DISTANCE = 48;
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
  const isMobileRef = useRef(false);
  const isNearViewportRef = useRef(false);
  const targetRef = useRef(0);
  const progressRef = useRef(0);
  const frameRef = useRef(0);
  const spreadRef = useRef(0);
  const spreadTriggeredRef = useRef(false);
  const spreadAnimRef = useRef({ from: 0, to: 0, start: 0 });
  const [isStatic, setIsStatic] = useState(false);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    const card = cardRefs.current[0];
    if (!stage || !card) return;

    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    const gap = stageWidth < 640 ? 16 : 20;
    const fanInset = stageWidth < 640 ? 0 : 16;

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
      enterY: window.innerHeight * 0.6 + cardHeight,
      targets,
    };
  }, []);

  const applyFrame = useCallback((t: number) => {
    const layout = layoutRef.current;
    if (!layout) return;

    const viewportHeight = window.innerHeight;
    const mobile = isMobileRef.current;
    const header = headerRef.current;
    if (header) {
      const headerProgress = clamp(t / HEADER_DURATION);
      const transform = `translate3d(0, ${lerp(viewportHeight * 0.25, 0, headerProgress)}px, 0) scale(${lerp(1, 0.85, headerProgress)})`;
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
      const rotateX = mobile ? 0 : lerp(90, 0, entranceProgress);
      const translateZ = mobile ? 0 : lerp(750, 0, entranceProgress);
      const scale = lerp(stacked.scale, target.scale, spreadProgress);
      const transform = mobile
        ? `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`
        : `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) perspective(1200px) translateZ(${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`;
      if (card.style.transform !== transform) card.style.transform = transform;

      if (!mobile) {
        const originY = lerp(entranceProgress < 1 ? 100 : -20, 50, spreadProgress);
        const transformOrigin = `50% ${originY}%`;
        if (card.style.transformOrigin !== transformOrigin) {
          card.style.transformOrigin = transformOrigin;
        }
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
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    let frame = 0;

    const syncLayoutMode = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setIsStatic(reducedMotionQuery.matches || mobileQuery.matches);
      });
    };

    syncLayoutMode();
    reducedMotionQuery.addEventListener("change", syncLayoutMode);
    mobileQuery.addEventListener("change", syncLayoutMode);
    return () => {
      reducedMotionQuery.removeEventListener("change", syncLayoutMode);
      mobileQuery.removeEventListener("change", syncLayoutMode);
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

    const desktopWheelQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    let wheelGateActive = false;
    let wheelGateReleased = false;
    let wheelGateStartedAt = 0;
    let lockedScrollY = 0;

    const setWheelGateState = (
      section: HTMLElement,
      state: "idle" | "active" | "released",
    ) => {
      if (section.dataset.scrollGate !== state) section.dataset.scrollGate = state;
    };

    const getWheelGateY = (section: HTMLElement) => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const scrollRange = section.offsetHeight - window.innerHeight;
      return sectionTop + scrollRange * SPREAD_THRESHOLD;
    };

    function tick() {
      frameRef.current = 0;
      const target = targetRef.current;
      const delta = target - progressRef.current;
      const mobile = isMobileRef.current;
      const animation = spreadAnimRef.current;
      const animationProgress = clamp(
        (performance.now() - animation.start) / SPREAD_ANIM_MS,
      );
      spreadRef.current = lerp(
        animation.from,
        animation.to,
        easeInOutCubic(animationProgress),
      );

      const settled = mobile || Math.abs(delta) < SETTLE_EPSILON;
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

    function handleWheel(event: WheelEvent) {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        !desktopWheelQuery.matches ||
        !isNearViewportRef.current ||
        document.body.classList.contains("menu-is-open")
      ) {
        return;
      }

      const section = sectionRef.current;
      if (!section || event.deltaY === 0) return;

      const deltaMultiplier =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? window.innerHeight
            : 1;
      const deltaY = event.deltaY * deltaMultiplier;

      if (deltaY < 0) {
        if (wheelGateActive) {
          wheelGateActive = false;
          wheelGateReleased = false;
          setWheelGateState(section, "idle");
        }
        return;
      }

      const gateY = getWheelGateY(section);
      if (wheelGateReleased && window.scrollY < gateY - GATE_RESET_DISTANCE) {
        wheelGateReleased = false;
        setWheelGateState(section, "idle");
      }
      if (wheelGateReleased) return;

      const now = performance.now();
      if (wheelGateActive) {
        if (now - wheelGateStartedAt >= SCROLL_GATE_MS) {
          wheelGateActive = false;
          wheelGateReleased = true;
          setWheelGateState(section, "released");
          return;
        }

        event.preventDefault();
        if (Math.abs(window.scrollY - lockedScrollY) > 1) {
          window.scrollTo(0, lockedScrollY);
        }
        return;
      }

      const nextScrollY = window.scrollY + deltaY;
      const reachesGate = window.scrollY < gateY && nextScrollY >= gateY - 1;
      const isAtGate = Math.abs(window.scrollY - gateY) <= 2;
      if (!reachesGate && !isAtGate) return;

      event.preventDefault();
      wheelGateActive = true;
      wheelGateStartedAt = now;
      lockedScrollY = Math.ceil(gateY + 1);
      setWheelGateState(section, "active");
      window.scrollTo(0, lockedScrollY);
      syncTarget(true);
    }

    let wheelListenerAttached = false;
    const setWheelListenerActive = (active: boolean) => {
      if (active === wheelListenerAttached) return;
      wheelListenerAttached = active;
      if (active) window.addEventListener("wheel", handleWheel, { passive: false });
      else window.removeEventListener("wheel", handleWheel);
    };

    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      wheelGateActive = false;
      wheelGateReleased = false;
      if (sectionRef.current) setWheelGateState(sectionRef.current, "idle");
      measure();
      syncTarget(true);
    };

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const syncMobileMode = () => {
      isMobileRef.current = mobileQuery.matches;
      cardRefs.current.forEach((card) => {
        if (card) card.style.transformOrigin = isMobileRef.current ? "50% 50%" : "";
      });
    };
    syncMobileMode();
    const handleMobileChange = () => {
      syncMobileMode();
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
          setWheelListenerActive(isNear);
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
      setWheelListenerActive(true);
    }

    const handleScroll = () => {
      if (wheelGateReleased && sectionRef.current) {
        const gateY = getWheelGateY(sectionRef.current);
        if (window.scrollY < gateY - GATE_RESET_DISTANCE) {
          wheelGateReleased = false;
          setWheelGateState(sectionRef.current, "idle");
        }
      }
      syncTarget();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    mobileQuery.addEventListener("change", handleMobileChange);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      setWheelListenerActive(false);
      window.removeEventListener("resize", handleResize);
      mobileQuery.removeEventListener("change", handleMobileChange);
      sectionObserver?.disconnect();
      animatedSection?.classList.remove("is-active");
      if (animatedSection) setWheelGateState(animatedSection, "idle");
      isNearViewportRef.current = false;
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
    };
  }, [applyFrame, isStatic, measure]);

  return (
    <section
      ref={sectionRef}
      className={`division-stack${isStatic ? " division-stack--static" : ""}`}
      data-scroll-gate="idle"
      id="companies"
      style={isStatic ? undefined : { height: `${(TIMELINE_END + 1) * SCROLL_UNIT_SVH}svh` }}
      aria-labelledby="division-stack-title"
    >
      <span className="anchor-target" id="group" aria-hidden="true" />
      <div className="division-stack-pin">
        <header className="division-stack-heading" ref={headerRef}>
          <h2 id="division-stack-title">Four companies, one operating group</h2>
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
              <Link
                className="division-card-media"
                href={`/${division.slug}`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <Image
                  src={divisionCardImage[division.slug]}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 90vw, 340px"
                />
                <div className="division-card-shade" aria-hidden="true" />
                <h3>{division.short}</h3>
              </Link>
              <p className="division-card-copy">{division.description}</p>
              <Link className="division-card-link" href={`/${division.slug}`}>
                Learn more
                <span className="sr-only"> about {division.name}</span>
              </Link>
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
  );
}
