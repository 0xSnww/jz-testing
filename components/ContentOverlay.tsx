import { Phone } from "lucide-react";
import type { ContentPageData } from "@/app/content-data";
import { displayHeading } from "@/app/display-text";
import { BidForm } from "@/components/BidForm";
import { ActionLink, LinkedCard, SectionCards } from "@/components/ContentPage";
import { ArrowGlyph } from "@/components/ArrowGlyph";

/* Which sections survive the condensed view, chosen editorially rather than by
   rule. Ids come from `groupPages` in app/content-data.ts. */
const overlaySections: Record<string, string[]> = {
  about: ["mission", "standards"],
  safety: ["planning", "active-facilities"],
};

const overlayLabels: Record<string, string> = {
  about: "About",
  safety: "Safety",
  contact: "Contact",
};

export function ContentOverlay({
  data,
  titleId,
  defaultDivision,
}: {
  data: ContentPageData;
  titleId: string;
  defaultDivision?: string;
}) {
  const isContact = data.key === "contact";
  const contactSection = data.sections.find((section) => section.layout === "contact");
  const allowed = overlaySections[data.key] ?? [];
  const sections = data.sections.filter((section) => allowed.includes(section.id));

  return (
    <div className="route-overlay-body">
      <h2 id={titleId}>{displayHeading(data.title)}</h2>
      <p className="route-overlay-lead">{data.introduction}</p>

      {data.actions?.length ? (
        <div className="route-overlay-actions">
          {data.actions.map((action) => <ActionLink action={action} key={action.href} />)}
        </div>
      ) : null}

      {sections.map((section) => (
        <div className="route-overlay-section" key={section.id}>
          <h3>{displayHeading(section.title)}</h3>
          {section.paragraphs?.[0] ? <p>{section.paragraphs[0]}</p> : null}
          {section.bullets?.length ? (
            <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
          ) : null}
          <SectionCards cards={section.cards} headingLevel={4} />
        </div>
      ))}

      {isContact ? (
        <>
          <div className="route-overlay-actions">
            <a href="tel:+13057932984"><Phone aria-hidden="true" size={18} /> (305) 793-2984</a>
            <a href="mailto:estimating@jzdemo.com">estimating@jzdemo.com</a>
          </div>
          {contactSection?.paragraphs?.map((line) => (
            <p className="route-overlay-eyebrow" key={line}>{line}</p>
          ))}
          {contactSection?.cards?.length ? (
            <div className="metric-contact-lanes" aria-label="JZ service lane emails">
              {contactSection.cards.map((card) => <LinkedCard card={card} key={card.title} />)}
            </div>
          ) : null}
          <div className="route-overlay-section">
            <BidForm defaultDivision={defaultDivision} />
          </div>
        </>
      ) : null}

      <div className="route-overlay-footer">
        {/* Native anchor: a <Link> to the URL we are already on is a no-op, and
            only a hard navigation escapes the interception rewrite. */}
        <a className="route-overlay-full" href={`/${data.path}`}>
          View the full {overlayLabels[data.key] ?? data.key} page
          <ArrowGlyph />
        </a>
      </div>
    </div>
  );
}
