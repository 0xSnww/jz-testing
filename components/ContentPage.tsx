import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, Phone } from "lucide-react";
import type {
  ContentAction,
  ContentCard,
  ContentPageData,
  ContentSection,
  Specification,
} from "@/app/content-data";
import { divisionContacts, divisionLabels } from "@/app/content-data";
import { displayHeading } from "@/app/display-text";
import { BidForm } from "@/components/BidForm";
import { JZMedia, resolveJZMedia, type MediaRef } from "@/components/JZMedia";
import { DivisionHeader, GroupHeader } from "@/components/SiteNavigation";

type SectionVariant =
  | "editorial"
  | "media-split"
  | "roster"
  | "principles"
  | "directory"
  | "portfolio"
  | "specifications";

type ResolvedSection = {
  section: ContentSection;
  media: MediaRef | null;
  variant: SectionVariant;
};

type SectionRun =
  | { kind: "section"; item: ResolvedSection }
  | { kind: "rail"; items: ResolvedSection[] };

function ActionLink({ action }: { action: ContentAction }) {
  const icon = action.label.toLowerCase().includes("download")
    ? <ArrowDownToLine aria-hidden="true" size={17} />
    : <ArrowUpRight aria-hidden="true" size={17} />;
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
          sizes="(max-width: 560px) 100vw, (max-width: 820px) 50vw, 300px"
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
      {card.href ? <ArrowUpRight aria-hidden="true" size={21} /> : null}
    </>
  );

  const className = `metric-content-card${portraitRow ? " has-portrait" : ""}`;
  if (!card.href) return <article className={className}>{body}</article>;
  if (card.href.startsWith("mailto:")) return <a className={`${className} is-linked`} href={card.href}>{body}</a>;
  return <Link className={`${className} is-linked`} href={card.href}>{body}</Link>;
}

function sectionVariant(data: ContentPageData, section: ContentSection, media: MediaRef | null): SectionVariant {
  const cards = section.cards ?? [];

  if (section.specifications?.length) return "specifications";
  if (["markets", "sectors"].includes(section.id)) return "directory";
  if (cards.length && cards.every((card) => Boolean(card.href))) return "directory";
  if (
    cards.length
    && (
      data.category === "team"
      || ["leadership", "team", "office", "field"].includes(section.id)
    )
  ) return "roster";
  if (cards.length && ["values", "standards", "reliability"].includes(section.id)) {
    return "principles";
  }
  if (cards.length && data.category === "service") return "directory";
  if (media) return "media-split";
  if (cards.length) return "principles";
  return "editorial";
}

function groupEditorialSections(items: ResolvedSection[]): SectionRun[] {
  const runs: SectionRun[] = [];
  let index = 0;

  while (index < items.length) {
    const item = items[index];

    if (item.variant !== "editorial") {
      runs.push({ kind: "section", item });
      index += 1;
      continue;
    }

    const editorialRun: ResolvedSection[] = [];
    while (items[index]?.variant === "editorial") {
      editorialRun.push(items[index]);
      index += 1;
    }

    if (editorialRun.length > 1) runs.push({ kind: "rail", items: editorialRun });
    else runs.push({ kind: "section", item: editorialRun[0] });
  }

  return runs;
}

function SectionBody({ section }: { section: ContentSection }) {
  if (!section.paragraphs?.length && !section.bullets?.length) return null;

  return (
    <div className="metric-content-body">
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
    <div className="metric-spec-grid" data-card-count={specifications.length}>
      {specifications.map((spec) => (
        <article key={spec.title}>
          <h3>{displayHeading(spec.title)}</h3>
          {spec.dimensions?.length ? <p>{spec.dimensions.join(" / ")}</p> : null}
          <h4>Best used for</h4>
          <ul>{spec.bestFor.map((item) => <li key={item}>{item}</li>)}</ul>
          <Link href={contactHref}>Request this service <ArrowUpRight aria-hidden="true" size={16} /></Link>
        </article>
      ))}
    </div>
  );
}

function EditorialSection({ item, contactHref }: { item: ResolvedSection; contactHref: string }) {
  const { section, media, variant } = item;
  const cardCount = section.cards?.length ?? section.specifications?.length;

  return (
    <section
      className={[
        "metric-content-section",
        `layout-${variant}`,
        `tone-${section.tone ?? "paper"}`,
        section.paragraphs?.length || section.bullets?.length ? "has-body" : "",
        media ? "has-media" : "",
        section.cards?.length ? "has-cards" : "",
        section.specifications?.length ? "has-specifications" : "",
      ].filter(Boolean).join(" ")}
      id={section.id}
      data-layout={variant}
      data-card-count={cardCount}
      data-media-orientation={media?.orientation}
    >
      <header>
        <h2>{displayHeading(section.title)}</h2>
      </header>

      <SectionBody section={section} />

      {media ? (
        <figure className="metric-content-media" data-media-orientation={media.orientation}>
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
      className="metric-content-chapter-rail tone-paper"
      data-layout="chapter-rail"
      aria-label="More about this capability"
    >
      {items.map(({ section }, index) => (
        <article className="metric-content-chapter" id={section.id} key={section.id}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <header><h2>{displayHeading(section.title)}</h2></header>
          <SectionBody section={section} />
        </article>
      ))}
    </section>
  );
}

export function ContentPage({ data, defaultDivision }: { data: ContentPageData; defaultDivision?: string }) {
  const contact = data.division ? divisionContacts[data.division] : null;
  const contactHref = data.division ? `/contact?division=${data.division}` : "/contact";
  const breadcrumb = data.division ? divisionLabels[data.division] : "JZ Group";
  const heroAsset = resolveJZMedia(data, { motion: Boolean(data.division) });
  const isContactPage = data.category === "contact";
  const resolvedSections = isContactPage
    ? []
    : data.sections.map((section) => {
      const media = resolveJZMedia(data, { sectionId: section.id });
      return { section, media, variant: sectionVariant(data, section, media) };
    });
  const sectionRuns = groupEditorialSections(resolvedSections);
  const contactCards = isContactPage ? data.sections.flatMap((section) => section.cards ?? []) : [];
  const supplementalContactLines = isContactPage
    ? data.sections
      .flatMap((section) => section.paragraphs ?? [])
      .filter((line) => !/^(email|phone|address|group office):/i.test(line))
    : [];

  return (
    <main
      className={`content-page metric-content-page content-${data.division ?? "group"} content-${data.category}`}
      data-content-source={data.sourceUrl}
      data-page-key={data.key}
    >
      {data.division ? <DivisionHeader division={data.division} /> : <GroupHeader />}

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
              <Link className="metric-hero-link" href={contactHref}>Discuss a project <ArrowUpRight aria-hidden="true" size={17} /></Link>
            </div>
          </div>
        </div>
      </section>

      {data.stats?.length ? (
        <section className="metric-content-stats" aria-label="Page facts">
          {data.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
        </section>
      ) : null}

      <div className="metric-content-sections">
        {sectionRuns.map((run) => run.kind === "rail"
          ? <ChapterRail items={run.items} key={`rail-${run.items[0].section.id}`} />
          : <EditorialSection item={run.item} contactHref={contactHref} key={run.item.section.id} />)}
      </div>

      {data.faqs?.length ? (
        <section className="metric-faq" id="questions">
          <header>
            <h2>What reviewers usually need to know</h2>
          </header>
          <div>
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
          <div>
            <h2 id="content-form-title">Put the project in front of estimating</h2>
            <p>Include the service lane, location, facility status, bid date, and the scope information currently available.</p>
            <div className="metric-contact-identity">
              <strong>{breadcrumb}</strong>
              <span>{contact?.address ?? "15219 NW 60th Ave, Miami Lakes, Florida 33014"}</span>
              {supplementalContactLines.map((line) => <span key={line}>{line}</span>)}
            </div>
            <div className="metric-direct-contact">
              <a href="tel:+13057932984"><Phone aria-hidden="true" size={18} />(305) 793-2984</a>
              <a href={`mailto:${contact?.email ?? "estimating@jzdemo.com"}`}>{contact?.email ?? "estimating@jzdemo.com"}</a>
            </div>
            {contactCards.length ? (
              <div className="metric-contact-lanes" aria-label="JZ service lane emails">
                {contactCards.map((card) => <LinkedCard card={card} key={card.title} />)}
              </div>
            ) : null}
          </div>
          <BidForm defaultDivision={defaultDivision ?? data.division} />
        </section>
      ) : null}

      {data.related?.length ? (
        <section className="metric-related" aria-labelledby="related-title">
          <header>
            <h2 id="related-title">Related JZ capabilities</h2>
          </header>
          <div data-card-count={data.related.length}>
            {data.related.map((item, index) => <LinkedCard card={item} key={`${item.title}-${index}`} />)}
          </div>
        </section>
      ) : null}

      {!isContactPage ? (
        <section className="metric-page-cta">
          <h2>Let&apos;s put the right JZ company behind it</h2>
          <Link href={contactHref}>Send project details <ArrowUpRight aria-hidden="true" size={22} /></Link>
        </section>
      ) : null}

      <footer className="metric-subpage-footer">
        <div><strong>{breadcrumb}</strong><span>{contact?.address ?? "15219 NW 60th Ave, Miami Lakes, Florida 33014"}</span></div>
        <div><span>South Florida</span><a href="tel:+13057932984">(305) 793-2984</a></div>
        <div><Link href="/">JZ Group</Link><Link href={contactHref}>Contact</Link></div>
      </footer>
    </main>
  );
}
