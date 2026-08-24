import Image from "next/image";
import Link from "next/link";
import { BidForm } from "@/components/BidForm";
import { ArrowGlyph } from "@/components/ArrowGlyph";
import { CinematicHero } from "@/components/CinematicHero";
import { DivisionSequence } from "@/components/DivisionSequence";
import { ProjectGallery } from "@/components/ProjectGallery";
import { GroupHeader } from "@/components/GroupNavigation";
import { activeProcess, clientLogos, contact, publicPortfolioStats, qualificationRecords } from "./data";

export default function Home() {
  return (
    <main className="metric-home">
      <GroupHeader />

      <CinematicHero />

      <section className="metric-statement" id="standard">
        <div className="metric-statement-grid" data-reveal="stagger">
          <div className="section-heading" data-reveal-item>
            <span className="section-label">The group</span>
            <h2>One standard across every handoff</h2>
          </div>
          <div data-reveal-item>
            <p>
              JZ Group coordinates general contracting, specialty demolition, commercial construction,
              and site logistics under one umbrella. The result is single-source accountability,
              disciplined trade sequencing, and a project that keeps moving.
            </p>
            <Link className="metric-text-link" href="/about" scroll={false}>How the group works <ArrowGlyph /></Link>
          </div>
        </div>
      </section>

      <section className="metric-trust" aria-label="Selected client relationships">
        <div className="metric-logo-row" data-reveal="fade">
          {clientLogos.map((client) => (
            <span className="metric-logo" key={client.name}>
              <Image src={client.src} alt={client.name} fill sizes="150px" unoptimized />
            </span>
          ))}
        </div>
      </section>

      <section className="metric-field-story" aria-labelledby="field-title">
        <Image
          src="/media/field-story/hero-field.webp"
          alt="JZ crews coordinating work inside a complex commercial interior"
          fill
          sizes="100vw"
        />
        <div className="metric-field-shade" />
        <div className="metric-field-copy" data-reveal="heading">
          <div className="section-heading">
            <span className="section-label is-inverse">How the work runs</span>
            <h2 id="field-title">The building keeps moving — so do we</h2>
          </div>
        </div>
        <ol className="metric-process" data-reveal="stagger">
          {activeProcess.map((step) => (
            <li key={step.title} data-reveal-item>
              <a href={step.href}>
                <strong>{step.title}</strong>
                <p>{step.description}</p>
                <ArrowGlyph />
              </a>
            </li>
          ))}
        </ol>
      </section>

      <DivisionSequence />

      <section className="metric-delivery" aria-labelledby="delivery-title">
        <div className="metric-delivery-media" data-reveal="media">
          <Image
            src="/media/field-story/one-group.webp"
            alt="JZ Group field team member representing the four operating companies"
            fill
            sizes="(max-width: 1024px) 100vw, 46vw"
            style={{ objectPosition: "center 35%" }}
          />
        </div>
        <div className="metric-delivery-copy" data-reveal="copy">
          <div className="section-heading">
            <span className="section-label">Continuity</span>
            <h2 id="delivery-title">First to plan, last to leave</h2>
          </div>
          <p>
            From preconstruction estimating and specialty demolition through general contracting,
            framing, finishes, and waste hauling, JZ delivers complete project continuity from one accountable group.
          </p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- deliberate hard navigation: a <Link> here is intercepted into an overlay, and this target needs the full page. */}
          <a className="metric-text-link" href="/about#standards">Review group standards <ArrowGlyph /></a>
        </div>
      </section>

      <section className="metric-proof" aria-labelledby="proof-title">
        <header className="section-heading" data-reveal="heading">
          <span className="section-label">The record</span>
          <h2 id="proof-title">Experience you can qualify</h2>
        </header>
        <div className="metric-proof-grid" data-reveal="stagger">
          {publicPortfolioStats.map((stat) => (
            <a href={stat.href} key={stat.label} data-reveal-item>
              <strong>{stat.value}</strong>
              <span>{stat.label}<ArrowGlyph /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="metric-projects" id="projects" aria-labelledby="projects-title">
        <header className="metric-section-header" data-reveal="heading">
          <div className="section-heading">
            <span className="section-label">Selected projects</span>
            <h2 id="projects-title">Comparable work, clear project records</h2>
          </div>
          <Link className="metric-text-link" href="/#projects">View all projects <ArrowGlyph /></Link>
        </header>
        <ProjectGallery />
      </section>

      <section className="metric-safety" aria-labelledby="safety-title">
        <div className="metric-safety-media" data-reveal="media">
          <Image
            src="/media/field-story/safety-detail.webp"
            alt="JZ safety equipment used during field operations"
            fill
            sizes="(max-width: 1024px) 100vw, 46vw"
            style={{ objectPosition: "center 28%" }}
          />
        </div>
        <div className="metric-safety-copy" data-reveal="copy">
          <div className="section-heading">
            <span className="section-label">Safety</span>
            <h2 id="safety-title">Safety is part of the deliverable</h2>
          </div>
          <div className="metric-qualification-list">
            {qualificationRecords.map((record, index) => (
              <details key={record.title} open={index === 0}>
                <summary>{record.title}<i aria-hidden="true">+</i></summary>
                <div className="metric-qualification-answer">
                  <p>{record.description}</p>
                </div>
              </details>
            ))}
          </div>
          <Link className="metric-text-link" href="/safety" scroll={false}>Review safety approach <ArrowGlyph /></Link>
        </div>
      </section>

      <section className="metric-contact" id="contact" aria-labelledby="contact-title">
        <div className="metric-contact-intro" data-reveal="copy">
          <div className="section-heading">
            <span className="section-label is-inverse">Contact</span>
            <h2 id="contact-title">Put the scope in front of JZ</h2>
          </div>
          <p>Send it once. JZ Group coordinates and delivers the scope with single-source accountability.</p>
          <div>
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <BidForm />
      </section>

      <footer className="metric-footer">
        <div className="metric-footer-brand">
          <Image src="/media/brand-logo.webp" alt="JZ Group" width={220} height={155} />
          <p>Commercial general contracting, healthcare build-outs, and self-performed specialty trades across South Florida.</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="#projects">Projects</a>
          <Link href="/safety" scroll={false}>Safety</Link>
          <Link href="/about" scroll={false}>About</Link>
          <Link href="/contact" scroll={false}>Contact</Link>
        </nav>
        <div className="metric-footer-meta">
          <span>{contact.address}</span>
          <span>Miami-Dade / Broward / Palm Beach</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </main>
  );
}
