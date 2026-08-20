# JZ Group Content Handoff

## Site structure (simplified 2026-08)

The site is 8 pages. Each division has one deep landing page carrying its
services, project record where available, container/fencing specifications
(waste), company story, team roster, and FAQs.

### JZ Group

- `/` — homepage
- `/about` — history, mission, group standards (former `/values`), leadership, field team
- `/safety`
- `/contact` — single intake for all four companies (`?division=` preselects the service lane)

### Divisions

- `/demolition`, `/construction`, `/waste-management`, `/development` — full
  division pages (hero, proof, capabilities, feature project, about + team,
  process, FAQs, contact close). Demolition, construction, and development also
  carry their project records at `#record`, with sector anchors `#healthcare`,
  `#education`, `#business-community`, `#retail-entertainment`, `#commercial`,
  and `#portfolio`. The homepage project gallery remains at `/#projects`.

All retired URLs (`/values`, `/*/about`, `/*/team`, `/*/services/*`,
`/*/contact`, `/projects`, `/*/projects`, `/*/projects/<sector>`, `/templates`,
`/walkthrough`) permanently redirect to their consolidated destinations via
`next.config.ts`.

## Where to edit

- `app/division-data.ts` — the four division pages: headline, services,
  specifications, feature, project records, about paragraphs, team roster,
  process, and FAQs.
- `app/content-data.ts` — the three group detail pages (`/about`, `/safety`, and
  `/contact`). Each page object has `title`, `introduction`, `sections`, and
  `sourceUrl` (the official JZ page used during migration).
- `components/SiteNavigation.tsx` — group and division headers.
- `components/DivisionTemplate.tsx` — division page layout.
- `components/ContentPage.tsx` — reusable detail-page layout.
- `components/JZMedia.tsx` — maps page keys and section ids to photography.
  A missing entry intentionally means no truthful supporting image exists yet.

## Adding photography

Add approved files under `public/media/`, register them in
`components/JZMedia.tsx` (`mediaAssets` plus the hero/section registries), and
keep the existing aspect ratios so layouts do not shift. Division-page hero and
feature media are set directly in `app/division-data.ts`.

## Before launch

- Confirm names, titles, addresses, emails, and project counts with JZ.
- Confirm every safety, training, equipment, and active-facility statement is
  current. (Copy is now written in direct voice — it states these programs as
  fact, so JZ must stand behind each claim.)
- Confirm permission for project names, client logos, and photographs.
- Confirm whether the seven luxury condominium records in the JZ Development
  portfolio belong with the division's workforce-housing-led story before
  launch. The source narratives currently point in different directions.
- Configure the Resend environment variables used by `/api/contact` and submit
  a real test scope.
- Set `NEXT_PUBLIC_SITE_URL` to the final production domain.
