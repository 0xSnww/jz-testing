import Image from "next/image";
import Link from "next/link";

import { divisionContacts } from "@/app/content-data";
import { displayHeading } from "@/app/display-text";
import type { DivisionTemplateData } from "@/app/division-data";
import {
  LinkedCard,
  SectionCards,
  SectionSpecifications,
} from "@/components/ContentPage";
import { DivisionHeader } from "@/components/SiteNavigation";
import { ArrowGlyph } from "@/components/ArrowGlyph";

function HeroMedia({ data }: { data: DivisionTemplateData }) {
  if (data.hero.type === "image" && data.hero.media) {
    return <Image src={data.hero.media} alt={data.hero.alt ?? ""} fill loading="eager" fetchPriority="high" sizes="100vw" />;
  }

  if (data.hero.type === "triptych" && data.hero.triptych) {
    return (
      <div className="metric-triptych" aria-hidden="true">
        {data.hero.triptych.map((item, index) => (
          <video autoPlay muted loop playsInline preload={index === 0 ? "auto" : "metadata"} poster={item.poster} key={item.media}>
            <source src={item.media} type="video/mp4" />
          </video>
        ))}
      </div>
    );
  }

  return (
    <video autoPlay muted loop playsInline preload="auto" poster={data.hero.poster} aria-label={`${data.name} field operations`}>
      {data.hero.mobileMedia ? <source src={data.hero.mobileMedia} type="video/mp4" media="(max-width: 760px)" /> : null}
      <source src={data.hero.media} type="video/mp4" />
    </video>
  );
}

function FeatureMedia({ data }: { data: DivisionTemplateData }) {
  if (data.feature.mediaType === "video") {
    return (
      <video autoPlay muted loop playsInline preload="metadata" poster={data.feature.poster} aria-label={data.feature.title}>
        <source src={data.feature.media} type="video/mp4" />
      </video>
    );
  }

  return <Image src={data.feature.media} alt={`${data.name} representative project work`} fill sizes="100vw" />;
}

export function DivisionTemplate({ data }: { data: DivisionTemplateData }) {
  const contact = divisionContacts[data.slug];
  const contactHref = `/contact?division=${data.slug}`;

  return (
    <main className={`metric-division metric-division-${data.slug}`}>
      <DivisionHeader division={data.slug} />

      <section className="metric-division-hero" id="top">
        <div className="metric-division-hero-media"><HeroMedia data={data} /></div>
        <div className="metric-division-hero-shade" />
        <div className="metric-division-hero-copy">
          <h1>{displayHeading(data.headline)}</h1>
          <div>
            <p>{data.introduction}</p>
            <div>
              <a className="metric-button" href={contactHref}>Send a scope <ArrowGlyph /></a>
              <a className="metric-hero-link" href={`mailto:${data.email}`}>{data.email}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="metric-division-proof" aria-label={`${data.name} project facts`}>
        <dl data-reveal="stagger">
          {data.proof.map((item) => <div key={item.label} data-reveal-item><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
        </dl>
      </section>

      <section className="metric-division-intro" id="capabilities">
        <h2 data-reveal="heading">{displayHeading(data.servicesLead)}</h2>
      </section>

      <section className="metric-service-index" aria-label={`${data.name} services`} data-reveal="stagger">
        {data.services.map((service) => {
          const content = (
            <>
              <h3>{displayHeading(service.name)}</h3>
              <p>{service.detail}</p>
              <ArrowGlyph />
            </>
          );
          return service.href
            ? <a href={service.href} key={service.name} data-reveal-item>{content}</a>
            : <article key={service.name} data-reveal-item>{content}</article>;
        })}
      </section>

      {data.specifications ? (
        <div className="metric-content-page">
          <section
            className="metric-content-section has-specifications"
            id="specifications"
            data-layout="specifications"
            data-card-count={data.specifications.items.length}
          >
            <header data-reveal="heading">
              <h2>{displayHeading(data.specifications.title)}</h2>
            </header>
            <SectionSpecifications
              specifications={data.specifications.items}
              contactHref={contactHref}
            />
          </section>
        </div>
      ) : null}

      <section className="metric-division-feature" id="proof">
        <div className="metric-division-feature-media" data-reveal="media"><FeatureMedia data={data} /></div>
        <div className="metric-division-feature-shade" />
        <div className="metric-division-feature-copy" data-reveal="copy">
          <h2>{displayHeading(data.feature.title)}</h2>
          <div>
            <p>{data.feature.description}</p>
            <dl>{data.feature.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      {data.record ? (
        <div className="metric-content-page metric-division-record">
          <div className="metric-content-sections">
            <section
              className="metric-content-section"
              id="record"
              data-layout="editorial"
            >
              <header data-reveal="heading">
                <h2>{displayHeading(data.record.title)}</h2>
              </header>
              {data.record.stats?.length ? (
                <div className="metric-content-stats" aria-label={`${data.name} project record facts`} data-reveal="stagger">
                  {data.record.stats.map((stat) => (
                    <div key={stat.label} data-reveal-item>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>

            {data.record.sectors.map((sector) => (
              <section
                className="metric-content-section has-body has-cards"
                id={sector.id}
                data-layout="portfolio"
                data-card-count={sector.cards.length}
                key={sector.id}
              >
                <header data-reveal="heading">
                  <h2>{displayHeading(sector.title)}</h2>
                </header>
                <div className="metric-content-body" data-reveal="copy">
                  <p>{sector.paragraph}</p>
                </div>
                <SectionCards cards={sector.cards} />
              </section>
            ))}
          </div>
        </div>
      ) : null}

      <div className="metric-content-page">
        <section
          className={`metric-content-section has-body${data.team?.length ? " has-cards" : ""}`}
          id="about"
          data-layout={data.team?.length ? "roster" : "editorial"}
          data-card-count={data.team?.length}
        >
          <header data-reveal="heading">
            <h2>{displayHeading(data.about.title)}</h2>
          </header>
          <div className="metric-content-body" data-reveal="copy">
            {data.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {data.team?.length ? (
            <div className="metric-content-card-grid" data-card-count={data.team.length}>
              {data.team.map((member) => (
                <LinkedCard
                  card={{ title: member.name, subtitle: member.role, image: member.image }}
                  portraitRow
                  key={member.name}
                />
              ))}
            </div>
          ) : null}
        </section>
      </div>

      <section className="metric-division-process" id="process">
        <header data-reveal="heading">
          <h2>One clear sequence</h2>
        </header>
        <ol data-reveal="stagger">
          {data.process.map((step) => (
            <li key={step.number} data-reveal-item>
              <span className="metric-division-process-number" aria-hidden="true">{step.number}</span>
              <div>
                <h3>{displayHeading(step.title)}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {data.faqs?.length ? (
        <section className="metric-faq" id="questions">
          <header data-reveal="heading">
            <h2>Common questions</h2>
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

      <section className="metric-division-contact" id="contact" data-reveal="heading">
        <h2>{displayHeading(data.close)}</h2>
        <div>
          <a href={contactHref}>Send project details <ArrowGlyph /></a>
          <a href="tel:+13057932984">{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </section>

      <footer className="metric-subpage-footer">
        <div><strong>{data.name}</strong><span>{data.legalName}</span><span>{contact.address}</span></div>
        <div><span>South Florida</span><a href="tel:+13057932984">{contact.phone}</a></div>
        <div><Link href="/">Back to JZ Group</Link><a href={contactHref}>Contact</a></div>
      </footer>
    </main>
  );
}
