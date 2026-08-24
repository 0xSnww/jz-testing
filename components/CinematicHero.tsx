"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowGlyph } from "@/components/ArrowGlyph";
import { useEffect, useLayoutEffect, useRef } from "react";

type HeroChapter = {
  title: string;
  detail: string;
  start: number;
  end: number;
};

const START_TIME = 2;
const END_TIME = 13;
const MAX_HERO_SCROLL_SPEED = 640;
const MAX_WHEEL_INPUT = 64;
const HERO_SCROLL_IDLE_TIMEOUT = 140;

const chapters = [
  {
    title: "Preconstruction and containment",
    detail: "Selective removal planned around active and occupied facilities.",
    start: 2,
    end: 4.8,
  },
  {
    title: "Structural framing and trade coordination",
    detail: "Heavy-gauge framing and building layout sequenced with mechanical trades.",
    start: 4.8,
    end: 7.5,
  },
  {
    title: "Interiors, drywall and specialty finishes",
    detail: "Drywall, acoustical ceilings, and architectural systems built to specification.",
    start: 7.5,
    end: 10.1,
  },
  {
    title: "Clean turnover and project delivery",
    detail: "A cleared, inspected facility turned over ready for immediate operation.",
    start: 10.1,
    end: 13,
  },
] as const satisfies readonly HeroChapter[];

function getChapterIndex(time: number) {
  if (time <= chapters[0].start) return 0;
  const index = chapters.findIndex((chapter) => time >= chapter.start && time < chapter.end);
  return index === -1 ? chapters.length - 1 : index;
}

export function CinematicHero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const progressBar = useRef<HTMLSpanElement>(null);

  const setActiveChapter = (index: number) => {
    const element = root.current;
    if (!element) return;
    if (element.dataset.chapter === String(index)) return;
    element.dataset.chapter = String(index);

    const chapterElements = Array.from(
      element.querySelectorAll<HTMLElement>(".compact-hero-chapter"),
    );
    chapterElements.forEach((chapter, chapterIndex) => {
      const active = chapterIndex === index;
      chapter.toggleAttribute("data-active", active);
      if (active) chapter.setAttribute("aria-current", "step");
      else chapter.removeAttribute("aria-current");
    });

    const activeElement = chapterElements[index];
    if (element.dataset.enhanced !== "true"
      && window.matchMedia("(max-width: 1024px)").matches
      && activeElement) {
      const rail = element.querySelector<HTMLElement>(".compact-hero-chapters");
      rail?.scrollTo({
        left: activeElement.offsetLeft - (rail.clientWidth - activeElement.offsetWidth) / 2,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  };

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    let anchorFrame = 0;

    /* A plain homepage load always opens on the main hero. Hash links retain
       their intended section, and closing an intercepted overlay does not
       remount this component, so the reader returns to the card they opened. */
    if (!window.location.hash) {
      const previousBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = previousBehavior;
    }

    const alignAnchor = () => {
      const anchorId = decodeURIComponent(window.location.hash.slice(1));
      if (!anchorId || anchorId === "top") return;
      if (anchorFrame) cancelAnimationFrame(anchorFrame);
      anchorFrame = requestAnimationFrame(() => {
        anchorFrame = requestAnimationFrame(() => {
          const target = document.getElementById(anchorId);
          if (!target) return;
          const previousBehavior = document.documentElement.style.scrollBehavior;
          document.documentElement.style.scrollBehavior = "auto";
          target.scrollIntoView({ block: "start" });
          document.documentElement.style.scrollBehavior = previousBehavior;
        });
      });
    };

    alignAnchor();
    window.addEventListener("hashchange", alignAnchor);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) element.dataset.enhanced = "true";

    return () => {
      if (anchorFrame) cancelAnimationFrame(anchorFrame);
      window.removeEventListener("hashchange", alignAnchor);
    };
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const precisePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let targetY = window.scrollY;
    let previousFrameTime = performance.now();
    let lastWheelTime = 0;

    const stopPacing = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      targetY = window.scrollY;
      previousFrameTime = performance.now();
    };

    const paceScroll = (time: number) => {
      const elapsed = Math.min(32, Math.max(1, time - previousFrameTime));
      previousFrameTime = time;
      const currentY = window.scrollY;
      const distance = targetY - currentY;

      /* Never let an old wheel target keep moving the page after the gesture
         has ended. A short idle cutoff still smooths a wheel notch, while
         trackpad motion remains tied to the live input stream. */
      if (
        Math.abs(distance) <= 0.5
        || time - lastWheelTime > HERO_SCROLL_IDLE_TIMEOUT
      ) {
        frame = 0;
        targetY = currentY;
        return;
      }

      const maximumStep = MAX_HERO_SCROLL_SPEED * (elapsed / 1000);
      const easedStep = distance * 0.2;
      const step = Math.max(-maximumStep, Math.min(maximumStep, easedStep));
      window.scrollTo(0, currentY + step);
      frame = requestAnimationFrame(paceScroll);
    };

    const handleWheel = (event: WheelEvent) => {
      if (
        event.defaultPrevented
        || event.ctrlKey
        || event.metaKey
        || reducedMotionQuery.matches
        || !precisePointerQuery.matches
      ) return;

      const start = element.offsetTop;
      const end = start + Math.max(0, element.offsetHeight - window.innerHeight);
      const currentY = window.scrollY;
      const direction = Math.sign(event.deltaY);
      if (!direction || currentY < start - 1 || currentY > end + 1) return;

      /* Release immediately at both boundaries. The cap only operates while
         the pinned hero still has content to reveal, so it never traps the
         reader inside the section. */
      if (
        (direction > 0 && currentY >= end - 1 && targetY >= end - 1)
        || (direction < 0 && currentY <= start + 1 && targetY <= start + 1)
      ) return;

      event.preventDefault();
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? window.innerHeight
          : 1;
      const pixelDelta = Math.max(
        -MAX_WHEEL_INPUT,
        Math.min(MAX_WHEEL_INPUT, event.deltaY * unit),
      );

      /* Keep at most one capped input step queued. Accumulating every wheel
         event created a large invisible backlog that could continue scrolling
         after the user's hand had left the mouse or trackpad. */
      targetY = Math.max(start, Math.min(end, currentY + pixelDelta));
      lastWheelTime = performance.now();

      if (!frame) {
        previousFrameTime = performance.now();
        frame = requestAnimationFrame(paceScroll);
      }
    };

    const syncNativeScroll = () => {
      if (!frame) targetY = window.scrollY;
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", syncNativeScroll, { passive: true });
    window.addEventListener("keydown", stopPacing, { capture: true });
    window.addEventListener("pointerdown", stopPacing, { capture: true });
    window.addEventListener("touchstart", stopPacing, { passive: true, capture: true });

    return () => {
      stopPacing();
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", syncNativeScroll);
      window.removeEventListener("keydown", stopPacing, { capture: true });
      window.removeEventListener("pointerdown", stopPacing, { capture: true });
      window.removeEventListener("touchstart", stopPacing, { capture: true });
    };
  }, []);

  useEffect(() => {
    const element = root.current;
    const walkthrough = video.current;
    if (!element || !walkthrough) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      walkthrough.pause();
      walkthrough.currentTime = START_TIME;
      return;
    }

    let scrollFrame = 0;
    let videoFrame = 0;
    let targetTime = START_TIME;
    let renderedTime = START_TIME;

    const renderVideo = () => {
      videoFrame = 0;
      const difference = targetTime - renderedTime;
      renderedTime = Math.abs(difference) < 0.025
        ? targetTime
        : renderedTime + difference * 0.42;

      if (Math.abs(walkthrough.currentTime - renderedTime) > 1 / 48) {
        walkthrough.currentTime = renderedTime;
      }

      if (Math.abs(targetTime - renderedTime) >= 0.025) {
        videoFrame = requestAnimationFrame(renderVideo);
      }
    };

    const update = () => {
      scrollFrame = 0;
      const travel = Math.max(1, element.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (window.scrollY - element.offsetTop) / travel));
      targetTime = START_TIME + (END_TIME - START_TIME) * progress;

      if (progressBar.current) {
        progressBar.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      element.dataset.state = progress >= 0.92
        ? "resolution"
        : progress >= 0.1
          ? "chapters"
          : "intro";
      setActiveChapter(getChapterIndex(targetTime));

      if (!videoFrame) videoFrame = requestAnimationFrame(renderVideo);
    };

    const queueUpdate = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(update);
    };

    const prepareVideo = () => {
      walkthrough.pause();
      walkthrough.currentTime = START_TIME;
      renderedTime = START_TIME;
      update();
    };

    if (walkthrough.readyState >= 1) prepareVideo();
    else walkthrough.addEventListener("loadedmetadata", prepareVideo, { once: true });

    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);

    return () => {
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      if (videoFrame) cancelAnimationFrame(videoFrame);
      walkthrough.removeEventListener("loadedmetadata", prepareVideo);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
    };
  }, []);

  return (
    <section
      className="compact-hero"
      data-pinned-scroll="compact"
      data-scroll-pace="soft-cap"
      data-state="intro"
      id="top"
      ref={root}
      aria-labelledby="home-title"
    >
      <div className="compact-hero-stage">
        <video
          ref={video}
          className="compact-hero-media"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/media/jz-drone-walkthrough-poster.jpg"
          aria-label="A continuous walkthrough of a commercial interior moving from demolition to completion"
          onTimeUpdate={(event) => {
            if (root.current?.dataset.enhanced === "true") return;
            const currentTime = event.currentTarget.currentTime;
            if (root.current) {
              root.current.dataset.state = currentTime >= END_TIME
                ? "resolution"
                : currentTime >= START_TIME
                  ? "chapters"
                  : "intro";
            }
            setActiveChapter(getChapterIndex(currentTime));
          }}
        >
          <source src="/media/jz-drone-walkthrough-scrub.mp4" type="video/mp4" />
          <source src="/media/jz-drone-walkthrough.mp4" type="video/mp4" />
        </video>

        <div className="compact-hero-shade" aria-hidden="true" />

        <div className="compact-hero-intro">
          <h1 id="home-title">
            Built around what{" "}
            <span className="hero-script">can&apos;t stop</span>
          </h1>
          <div className="compact-hero-summary">
            <p>
              General contracting and complete project delivery, backed by four coordinated
              companies self-performing demolition, construction, waste management, and development.
            </p>
            <div>
              <Link href="#companies">Explore the group <ArrowGlyph /></Link>
              <Link href="/contact">Send a scope <ArrowGlyph /></Link>
            </div>
          </div>
        </div>

        <ol
          className="compact-hero-chapters"
          aria-label="Interior transformation phases"
          tabIndex={0}
        >
          {chapters.map((chapter, index) => (
            <li
              className="compact-hero-chapter"
              data-active={index === 0 ? "" : undefined}
              aria-current={index === 0 ? "step" : undefined}
              key={chapter.title}
            >
              <div className="compact-hero-chapter-frame">
                <div className="compact-hero-chapter-content">
                  <strong>{chapter.title}</strong>
                  <p>{chapter.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="compact-hero-resolution" aria-hidden="true">
          <Image src="/media/brand-logo.webp" alt="" width={180} height={126} />
        </div>

        <div className="compact-hero-progress" aria-hidden="true"><span ref={progressBar} /></div>
      </div>
    </section>
  );
}
