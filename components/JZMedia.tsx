import Image from "next/image";
import type { CSSProperties } from "react";
import type { ContentPageData } from "@/app/content-data";

export type MediaOrientation = "portrait" | "wide";

export type MediaRef = {
  src: string;
  alt: string;
  poster?: string;
  type?: "image" | "video";
  orientation?: MediaOrientation;
  fit: "cover" | "contain";
  focus: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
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
  groupFieldTeam: {
    src: "/media/jzg/group-field-team.webp",
    alt: "Four JZ Group field crew members inside an active commercial interior",
    fit: "cover",
    focus: focus(),
  },
  jzGroupFieldOps: {
    src: "/media/website-photos/jz-group-field-operations.webp",
    alt: "A JZ Group team member in branded safety gear listing all four operating companies",
    fit: "cover",
    focus: focus(),
  },
  jzOperatingGroup: {
    src: "/media/field-story/one-group.webp",
    alt: "A JZ Group field leader representing the four coordinated operating companies",
    fit: "cover",
    focus: focus("center 35%"),
  },
  safetyContainmentBarrier: {
    src: "/media/jzg/safety-containment.webp",
    alt: "An infection-control containment barrier built around an active work zone",
    fit: "cover",
    focus: focus(),
  },
  safetyAirControl: {
    src: "/media/jzg/safety-air-control.webp",
    alt: "HEPA air-control equipment supporting contained work inside an occupied facility",
    fit: "cover",
    focus: focus(),
  },
  planReview100Biscayne: {
    src: "/media/jzg/project-100-biscayne.webp",
    alt: "A JZ team member reviewing marked-up construction drawings on site",
    fit: "cover",
    focus: focus("center 48%"),
  },
} satisfies Record<string, MediaRef>;

const groupHeroRegistry: Record<string, MediaRef> = {
  about: mediaAssets.groupFieldTeam,
  safety: mediaAssets.safetyContainmentBarrier,
  contact: mediaAssets.planReview100Biscayne,
};

/** A missing entry intentionally means that no truthful supporting image exists. */
const sectionMediaRegistry: Record<string, Record<string, MediaRef>> = {
  about: {
    identity: mediaAssets.jzOperatingGroup,
    field: mediaAssets.jzGroupFieldOps,
  },
  safety: { "active-facilities": mediaAssets.safetyAirControl },
};

export function resolveJZMedia(
  data: ContentPageData,
  options: { sectionId?: string } = {},
): MediaRef | null {
  if (options.sectionId) return sectionMediaRegistry[data.key]?.[options.sectionId] ?? null;
  return groupHeroRegistry[data.key] ?? null;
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
      sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1024px) 680px, 560px"
      data-media-src={asset.src}
      data-media-orientation={asset.orientation}
      style={mediaStyle}
    />
  );
}
