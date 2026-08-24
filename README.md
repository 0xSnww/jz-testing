# JZ Group Revised Website

Client-review build for the revised JZ Group flagship website and the four connected division websites.

## Live Review

- Flagship: https://jz-group-redesign-v2.vercel.app/
- JZ Demolition: https://jz-group-redesign-v2.vercel.app/demolition
- JZ Waste Management: https://jz-group-redesign-v2.vercel.app/waste-management
- JZ Construction: https://jz-group-redesign-v2.vercel.app/construction
- JZ Development: https://jz-group-redesign-v2.vercel.app/development

The public route system contains eight pages: the homepage, three group pages,
and the four division landings. Retired `/templates` and project-detail paths
permanently redirect into this simplified structure.

## Local Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000 in a browser.

## Quality Checks

```bash
npm run lint
npm run build
npm run test:e2e
```

## Design System

The site is built on a grid-led editorial construction system: a white canvas,
a visible 25 / 50 / 25 viewport grid, lightweight grotesk typography,
full-bleed construction photography, decisive brand-blue surfaces, and orange
reserved for direction and error.

Everything is driven from the token block at the top of `app/globals.css`:

- **Colour** — `--color-brand` (large decisive surfaces: footer, drawers, the
  contact block, the division deck), `--color-accent` (arrows, rules,
  indicators, errors — never a background or a primary button), `--color-text`,
  `--color-text-muted`, `--color-border`. Swapping JZ's own brand blue in is a
  one-line change to `--color-brand` and `--color-brand-deep`.
- **Type** — one family, Inter, self-hosted from `app/fonts`. Hierarchy comes
  from size, space, and rules, never weight: headings run at 300 with
  `-.015em` tracking. Allura is reserved for the single handwritten word in the
  homepage hero and should not be used as a heading face.
- **Layout** — a 1200px container (1480px above 1661px) with 30px desktop and
  20px compact gutters. `components/GridRails.tsx` draws the two vertical rules
  once at the document level; they disappear below 1025px along with the
  desktop navigation.
- **Shape and elevation** — 8px radius on media and panels, 100px on pills,
  square on navigation and form fields. The system is flat: regions separate on
  1px rules, never shadows.
- **Actions** — text plus the 35 × 14 orange arrow in `components/ArrowGlyph.tsx`.
  Filled buttons are reserved for form submit and the header CTA.

Two deliberate departures from the reference system, both for accessibility:
`--color-text-muted` and `--color-footer-muted` are a shade stronger so they
clear WCAG AA, every interactive surface has a visible focus ring, and
`prefers-reduced-motion` resolves every scroll-driven and looping effect to its
end state. The Playwright suite enforces all three.

## Project Structure

- `app/content-data.ts`: approved draft copy, source URLs, contacts, and group-page sections
- `app/division-data.ts`: division services, project records, teams, process, and FAQs
- `app/[division]/`: shared route generator for the four division pages
- `app/`: Next.js pages, global styling, metadata, and sitemap
- `components/`: shared and division-specific interface components
- `public/`: approved draft media and brand assets used by the site
- `tests/`: Playwright desktop, mobile, and accessibility checks

See `CONTENT-HANDOFF.md` for the complete page map, image-placeholder workflow, and launch verification list. Public claims, project media, contact details, and final division names should be reconfirmed with JZ before launch.
