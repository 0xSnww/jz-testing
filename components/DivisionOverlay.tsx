import Image from "next/image";

import { displayHeading } from "@/app/display-text";
import type { DivisionTemplateData } from "@/app/division-data";
import { ArrowGlyph } from "@/components/ArrowGlyph";

/* A dialog is the wrong place for autoplaying video, so the overlay always uses
   a still: the image itself, or the poster frame the full page would show. */
function overlayHeroImage(data: DivisionTemplateData) {
  if (data.hero.type === "image" && data.hero.media) {
    return { src: data.hero.media, alt: data.hero.alt ?? "" };
  }

  const poster =
    data.hero.type === "triptych"
      ? data.hero.triptych?.[0]?.poster
      : data.hero.poster;

  return poster ? { src: poster, alt: `${data.name} field operations` } : null;
}

export function DivisionOverlay({
  data,
  titleId,
}: {
  data: DivisionTemplateData;
  titleId: string;
}) {
  const hero = overlayHeroImage(data);

  return (
    <div className="division-overlay">
      {hero ? (
        <div className="route-overlay-hero">
          <Image src={hero.src} alt={hero.alt} fill sizes="(max-width: 768px) 100vw, 1080px" priority />
        </div>
      ) : null}

      <div className="route-overlay-body">
        <p className="route-overlay-eyebrow">
          <span>{data.index}</span>
          <span>{data.discipline}</span>
          <span>{data.legalName}</span>
        </p>

        <h2 id={titleId}>{displayHeading(data.headline)}</h2>
        <p className="route-overlay-lead">{data.introduction}</p>

        <dl className="route-overlay-proof">
          {data.proof.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        {/* Service hrefs are dropped: they point at page anchors this condensed
            view does not render. */}
        <div className="route-overlay-services">
          {data.services.map((service) => (
            <article key={service.name}>
              <h3>{displayHeading(service.name)}</h3>
              <p>{service.detail}</p>
            </article>
          ))}
        </div>

        <div className="route-overlay-section">
          <h3>{displayHeading(data.feature.title)}</h3>
          <p>{data.feature.description}</p>
        </div>

        {/* Native anchors: a <Link> would be intercepted into a second overlay
            stacked on this one. */}
        <div className="route-overlay-actions">
          <a className="metric-button" href={`/contact?division=${data.slug}`}>
            Send a scope <ArrowGlyph />
          </a>
          <a className="metric-hero-link" href={`mailto:${data.email}`}>{data.email}</a>
        </div>

        <div className="route-overlay-footer">
          <a className="route-overlay-full" href={`/${data.slug}`}>
            View the full {data.shortName} page
            <ArrowGlyph />
          </a>
        </div>
      </div>
    </div>
  );
}
