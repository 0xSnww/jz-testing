import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, Phone } from "lucide-react";
import type {
  ContentAction,
  ContentCard,
  ContentPageData,
  ContentSection,
  Specification,
} from "@/app/content-data";
import { displayHeading } from "@/app/display-text";
import { BidForm } from "@/components/BidForm";
import { JZMedia, resolveJZMedia, type MediaRef } from "@/components/JZMedia";
import { GroupHeader } from "@/components/GroupNavigation";
import { ArrowGlyph } from "@/components/ArrowGlyph";

type ResolvedSection = {
  section: ContentSection;
  media: MediaRef | null;
};

type SectionRun =
  | { kind: "section"; item: ResolvedSection }
  | { kind: "rail"; items: ResolvedSection[] };

export function ActionLink({ action }: { action: ContentAction }) {
  const icon = action.label.toLowerCase().includes("download")
    ? <ArrowDownToLine aria-hidden="true" size={17} />
    : <ArrowGlyph />;
  const content = <>{action.label}{icon}</>;

  if (action.external) return <a className="metric-button" href={action.href} target="_blank" rel="noreferrer">{content}</a>;
  return <Link className="metric-button" href={action.href}>{content}</Link>;
}

/** First letters of the first two words, e.g. "Zenaida Balseiro" -> "ZB". */
function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]?.toUpperCase() ?? "").join("");
}

export function LinkedCard({
  card,
  portraitRow = false,
  headingLevel = 3,
}: {
  card: ContentCard;
  portraitRow?: boolean;
  headingLevel?: 3 | 4;
}) {
  const body = (
    <>
      {card.image ? (
        <Image
          className="metric-card-portrait"
          src={card.image}
          alt={`${card.title}, ${card.subtitle ?? "JZ Group"}`}
          width={1200}
          height={1500}
          sizes="(max-width: 560px) 100vw, (max-width: 768px) 50vw, 300px"
        />
      ) : portraitRow ? (
        /* Keeps every card in a roster on the same baseline when only some of
           the people have a photo on file. */
        <span className="metric-card-portrait is-placeholder" aria-hidden="true">
          {initials(card.title)}
        </span>
      ) : null}
      <div>
        {headingLevel === 4
          ? <h4>{displayHeading(card.title)}</h4>
          : <h3>{displayHeading(card.title)}</h3>}
        {card.subtitle ? <p className="metric-card-subtitle">{card.subtitle}</p> : null}
        {card.description ? <p>{card.description}</p> : null}
      </div>
      {card.href ? <ArrowGlyph /> : null}
    </>
  );

  const className = `metric-content-card${portraitRow ? " has-portrait" : ""}`;
  if (!card.href) return <article className={className}>{body}</article>;
  if (card.href.startsWith("mailto:")) return <a className={`${className} is-linked`} href={card.href}>{body}</a>;
  return <Link className={`${className} is-linked`} href={card.href}>{body}</Link>;
}

function groupContentSections(items: ResolvedSection[]): SectionRun[] {
  const runs: SectionRun[] = [];
  let index = 0;

  while (index < items.length) {
    const item = items[index];

    if (item.section.layout !== "chapter") {
      runs.push({ kind: "section", item });
      index += 1;
      continue;
    }

    const chapterRun: ResolvedSection[] = [];
    while (items[index]?.section.layout === "chapter") {
      chapterRun.push(items[index]);
      index += 1;
    }

    if (chapterRun.length > 1) runs.push({ kind: "rail", items: chapterRun });
    else runs.push({ kind: "section", item: chapterRun[0] });
  }

  return runs;
}

function SectionBody({ section, reveal = true }: { section: ContentSection; reveal?: boolean }) {
  if (!section.paragraphs?.length && !section.bullets?.length) return null;

  return (
    <div className="metric-content-body" data-reveal={reveal ? "copy" : undefined}>
      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.bullets?.length ? <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul> : null}
    </div>
  );
}

export function SectionCards({
  cards,
  headingLevel = 3,
}: {
  cards?: ContentCard[];
  headingLevel?: 3 | 4;
}) {
  if (!cards?.length) return null;

  const portraitRow = cards.some((card) => Boolean(card.image));

  return (
    <div className="metric-content-card-grid" data-card-count={cards.length}>
      {cards.map((card, index) => (
        <LinkedCard
          card={card}
          portraitRow={portraitRow}
          headingLevel={headingLevel}
          key={`${card.title}-${index}`}
        />
      ))}
    </div>
  );
}

export function SectionSpecifications({
  specifications,
  contactHref,
}: {
  specifications?: Specification[];
  contactHref: string;
}) {
  if (!specifications?.length) return null;

  return (
    <div className="metric-spec-grid" data-card-count={specifications.length} data-reveal="fade">
      {specifications.map((spec) => (
        <article key={spec.title}>
          <h3>{displayHeading(spec.title)}</h3>
          {spec.dimensions?.length ? <p>{spec.dimensions.join(" / ")}</p> : null}
          <h4>Best used for</h4>
          <ul>{spec.bestFor.map((item) => <li key={item}>{item}</li>)}</ul>
          <Link href={contactHref}>Request this service <ArrowGlyph /></Link>
        </article>
      ))}
    </div>
  );
}

function EditorialSection({ item, contactHref }: { item: ResolvedSection; contactHref: string }) {
  const { section, media } = item;
  const cardCount = section.cards?.length ?? section.specifications?.length;

  return (
    <section
      className={[
        "metric-content-section",
        section.paragraphs?.length || section.bullets?.length ? "has-body" : "",
        media ? "has-media" : "",
        section.cards?.length ? "has-cards" : "",
        section.specifications?.length ? "has-specifications" : "",
      ].filter(Boolean).join(" ")}
      id={section.id}
      data-layout={section.layout}
      data-align={section.align}
      data-card-count={cardCount}
      data-media-orientation={media?.orientation}
    >
      <header data-reveal="heading">
        <h2>{displayHeading(section.title)}</h2>
      </header>

      <SectionBody section={section} />

      {media ? (
        <figure className="metric-content-media" data-media-orientation={media.orientation} data-reveal="media">
          <JZMedia asset={media} />
        </figure>
      ) : null}

      <SectionCards cards={section.cards} />
      <SectionSpecifications specifications={section.specifications} contactHref={contactHref} />
    </section>
  );
}

function ChapterRail({ items }: { items: ResolvedSection[] }) {
  return (
    <section
      className="metric-content-chapter-rail"
      data-layout="chapter-rail"
      data-reveal="stagger"
      aria-label="More about this capability"
    >
      {items.map(({ section }, index) => (
        <article className="metric-content-chapter" id={section.id} key={section.id} data-reveal-item>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <header><h2>{displayHeading(section.title)}</h2></header>
          <SectionBody section={section} reveal={false} />
        </article>
      ))}
    </section>
  );
}

export function ContentPage({ data, defaultDivision }: { data: ContentPageData; defaultDivision?: string }) {
  const contactHref = "/contact";
  const breadcrumb = "JZ Group";
  const heroAsset = resolveJZMedia(data);
  const contactSection = data.sections.find((section) => section.layout === "contact");
  const isContactPage = Boolean(contactSection);
  const resolvedSections = isContactPage
    ? []
    : data.sections.map((section) => {
      const media = resolveJZMedia(data, { sectionId: section.id });
      return { section, media };
    });
  const sectionRuns = groupContentSections(resolvedSections);
  const contactCards = contactSection?.cards ?? [];
  const supplementalContactLines = contactSection?.paragraphs ?? [];

  return (
    <main
      className={`content-page metric-content-page content-group content-${data.category}`}
      data-content-source={data.sourceUrl}
      data-page-key={data.key}
    >
      <GroupHeader />

      <section className="metric-content-hero" id="top">
        <div className="metric-content-hero-media">
          {heroAsset ? <JZMedia asset={heroAsset} priority /> : null}
        </div>
        <div className="metric-content-hero-shade" />
        <div className="metric-content-hero-copy">
          <h1>{displayHeading(data.title)}</h1>
          <div className="metric-content-hero-bottom">
            <p>{data.introduction}</p>
            <div>
              {data.actions?.map((action) => <ActionLink action={action} key={action.href} />)}
              <a className="metric-hero-link" href={contactHref}>Discuss a project <ArrowGlyph /></a>
            </div>
          </div>
        </div>
      </section>

      <div className="metric-content-sections">
        {sectionRuns.map((run) => run.kind === "rail"
          ? <ChapterRail items={run.items} key={`rail-${run.items[0].section.id}`} />
          : <EditorialSection item={run.item} contactHref={contactHref} key={run.item.section.id} />)}
      </div>

      {data.faqs?.length ? (
        <section className="metric-faq" id="questions">
          <header data-reveal="heading">
            <h2>What reviewers usually need to know</h2>
          </header>
          <div data-reveal="fade">
            {data.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}<i aria-hidden="true">+</i></summary>
                <div className="metric-faq-answer"><p>{faq.answer}</p></div>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {isContactPage ? (
        <section className="metric-content-form" aria-labelledby="content-form-title">
          <div data-reveal="copy">
            <h2 id="content-form-title">Put the project in front of estimating</h2>
            <p>Include the service lane, location, facility status, bid date, and the scope information currently available.</p>
            <div className="metric-contact-identity">
              <strong>{breadcrumb}</strong>
              <span>15219 NW 60th Ave, Miami Lakes, Florida 33014</span>
              {supplementalContactLines.map((line) => <span key={line}>{line}</span>)}
            </div>
            <div className="metric-direct-contact">
              <a href="tel:+13057932984"><Phone aria-hidden="true" size={18} />(305) 793-2984</a>
              <a href="mailto:estimating@jzdemo.com">estimating@jzdemo.com</a>
            </div>
            {contactCards.length ? (
              <div className="metric-contact-lanes" aria-label="JZ service lane emails">
                {contactCards.map((card) => <LinkedCard card={card} key={card.title} />)}
              </div>
            ) : null}
          </div>
          <BidForm defaultDivision={defaultDivision} />
        </section>
      ) : null}

      {data.related?.length ? (
        <section className="metric-related" aria-labelledby="related-title">
          <header data-reveal="heading">
            <h2 id="related-title">Related JZ capabilities</h2>
          </header>
          <div data-card-count={data.related.length} data-reveal="fade">
            {data.related.map((item, index) => <LinkedCard card={item} key={`${item.title}-${index}`} />)}
          </div>
        </section>
      ) : null}

      {!isContactPage ? (
        <section className="metric-page-cta" data-reveal="heading">
          <h2>Let&apos;s put the right JZ company behind it</h2>
          <a href={contactHref}>Send project details <ArrowGlyph /></a>
        </section>
      ) : null}

      <footer className="metric-subpage-footer">
        <div><strong>{breadcrumb}</strong><span>15219 NW 60th Ave, Miami Lakes, Florida 33014</span></div>
        <div><span>South Florida</span><a href="tel:+13057932984">(305) 793-2984</a></div>
        <div><Link href="/">JZ Group</Link><a href={contactHref}>Contact</a></div>
      </footer>
    </main>
  );
}
