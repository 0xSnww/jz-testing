import Image from "next/image";
import type { CSSProperties } from "react";
import type { ContentPageData } from "@/app/content-data";
import type { TemplateSlug } from "@/app/templates/template-data";

export type MediaOrientation = "landscape" | "portrait" | "wide";

export type MediaRef = {
  src: string;
  alt: string;
  poster?: string;
  type?: "image" | "video";
  orientation: MediaOrientation;
  fit: "cover" | "contain";
  focus: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
  allowRepeat?: boolean;
};

type MediaStyle = CSSProperties & {
  "--media-focus-desktop": string;
  "--media-focus-tablet": string;
  "--media-focus-mobile": string;
};

const focus = (
  desktop = "center",
  tablet = desktop,
  mobile = tablet,
): MediaRef["focus"] => ({ desktop, tablet, mobile });

const mediaAssets = {
  demolitionFloor: {
    src: "/media/field-story/demolition-floor.webp",
    alt: "Selective demolition underway inside a commercial building",
    orientation: "portrait",
    fit: "cover",
    focus: focus("center 46%", "center 42%", "center 38%"),
  },
  safetyDetail: {
    src: "/media/field-story/safety-detail.webp",
    alt: "A JZ field leader wearing required safety equipment inside an active facility",
    orientation: "portrait",
    fit: "cover",
    focus: focus("center 32%", "center 28%", "center 24%"),
  },
  wasteTruck: {
    src: "/media/field-story/waste-truck.webp",
    alt: "JZ Waste Management coordinating a roll-off container at an active jobsite",
    orientation: "landscape",
    fit: "cover",
    focus: focus("center 52%", "center", "58% center"),
  },
  fieldControl: {
    src: "/media/field-story/field-control.webp",
    alt: "JZ construction crews coordinating an interior build-out in the field",
    orientation: "landscape",
    fit: "cover",
    focus: focus("center", "center", "56% center"),
  },
  medicalFinish: {
    src: "/media/field-story/medical-finish.webp",
    alt: "A completed healthcare interior representing JZ project experience",
    orientation: "wide",
    fit: "cover",
    focus: focus(),
  },
  fieldLeadership: {
    src: "/media/field-story/field-leadership.webp",
    alt: "JZ field leadership reviewing work in progress",
    orientation: "landscape",
    fit: "cover",
    focus: focus("center 32%", "center 28%", "center 24%"),
  },
  oneGroup: {
    src: "/media/field-story/one-group.webp",
    alt: "A JZ Group field team member representing the four operating companies",
    orientation: "portrait",
    fit: "cover",
    focus: focus("center 34%", "center 30%", "center 26%"),
  },
  heroField: {
    src: "/media/field-story/hero-field.webp",
    alt: "JZ crews working together inside a complex commercial interior",
    orientation: "landscape",
    fit: "cover",
    focus: focus(),
  },
  developmentKitchen: {
    src: "/media/development/workforce-housing-kitchen.webp",
    alt: "A completed residential interior from a JZ Development property",
    orientation: "portrait",
    fit: "cover",
    focus: focus("center 48%", "center 45%", "center 42%"),
  },
} satisfies Record<string, MediaRef>;

const groupHeroRegistry: Record<string, MediaRef> = {
  about: mediaAssets.oneGroup,
  values: mediaAssets.heroField,
  safety: mediaAssets.safetyDetail,
  projects: mediaAssets.fieldControl,
  contact: mediaAssets.fieldLeadership,
};

const divisionHeroRegistry: Record<TemplateSlug, MediaRef> = {
  demolition: {
    type: "video",
    src: "/media/video/hero-demolition.mp4",
    poster: "/media/video/hero-demolition-poster.jpg",
    alt: "Specialty demolition operating inside a commercial interior",
    orientation: "wide",
    fit: "cover",
    focus: focus(),
  },
  construction: {
    type: "video",
    src: "/media/video/workflow-build.mp4",
    poster: "/media/video/workflow-build-poster.jpg",
    alt: "Commercial construction progressing through the field",
    orientation: "wide",
    fit: "cover",
    focus: focus(),
  },
  "waste-management": {
    type: "video",
    src: "/media/video/workflow-waste.mp4",
    poster: "/media/video/workflow-waste-poster.jpg",
    alt: "JZ Waste Management supporting a South Florida jobsite",
    orientation: "wide",
    fit: "cover",
    focus: focus(),
  },
  development: {
    type: "video",
    src: "/media/video/development-interior.mp4",
    poster: "/media/video/development-interior-poster.jpg",
    alt: "Completed interior from a JZ Development property",
    orientation: "wide",
    fit: "cover",
    focus: focus(),
  },
};

/** A missing entry intentionally means that no truthful supporting image exists. */
const sectionMediaRegistry: Record<string, Record<string, MediaRef>> = {
  about: { field: mediaAssets.fieldLeadership },
  "demolition/about": { "who-we-are": mediaAssets.demolitionFloor },
  "demolition/team": { field: mediaAssets.fieldLeadership },
  "demolition/services/interior-demolition": { preparation: mediaAssets.safetyDetail },
  "demolition/services/total-demolition": { preparation: mediaAssets.demolitionFloor },
  "demolition/services/waste-hauling": { "self-service": mediaAssets.wasteTruck },
  "demolition/projects": { approach: mediaAssets.demolitionFloor },
  "demolition/projects/healthcare": { experience: mediaAssets.medicalFinish },
  "waste-management/about": { "who-we-are": mediaAssets.wasteTruck },
  "waste-management/services/dumpster-rentals": { service: mediaAssets.wasteTruck },
  "construction/about": { story: mediaAssets.fieldLeadership },
  "construction/team": { field: mediaAssets.fieldLeadership },
  "construction/services/general-contracting": { preconstruction: mediaAssets.fieldControl },
  "construction/services/subcontracting": { drywall: mediaAssets.fieldControl },
  "construction/projects": { delivery: mediaAssets.fieldControl },
  "construction/projects/healthcare": { experience: mediaAssets.medicalFinish },
  "construction/projects/commercial": { experience: mediaAssets.fieldControl },
  "development/about": { mission: mediaAssets.developmentKitchen },
  "development/projects": { portfolio: mediaAssets.developmentKitchen },
};

export function resolveJZMedia(
  data: ContentPageData,
  options: { motion?: boolean; sectionId?: string } = {},
): MediaRef | null {
  if (options.sectionId) return sectionMediaRegistry[data.key]?.[options.sectionId] ?? null;
  if (options.motion && data.division) return divisionHeroRegistry[data.division];
  return groupHeroRegistry[data.key] ?? (data.division ? divisionHeroRegistry[data.division] : null);
}

export function JZMedia({
  asset,
  priority = false,
  className = "",
}: {
  asset: MediaRef;
  priority?: boolean;
  className?: string;
}) {
  const mediaStyle: MediaStyle = {
    objectFit: asset.fit,
    "--media-focus-desktop": asset.focus.desktop,
    "--media-focus-tablet": asset.focus.tablet,
    "--media-focus-mobile": asset.focus.mobile,
  };

  if (asset.type === "video") {
    return (
      <video
        className={className}
        autoPlay
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
        poster={asset.poster}
        aria-label={asset.alt}
        data-media-src={asset.src}
        data-media-orientation={asset.orientation}
        style={mediaStyle}
      >
        <source src={asset.src} type="video/mp4" />
      </video>
    );
  }

  return (
    <Image
      className={className}
      src={asset.src}
      alt={asset.alt}
      fill
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1099px) 680px, 560px"
      data-media-src={asset.src}
      data-media-orientation={asset.orientation}
      style={mediaStyle}
    />
  );
}
