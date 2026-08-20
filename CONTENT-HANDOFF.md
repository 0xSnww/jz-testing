# JZ Group Content Handoff

## Site structure (simplified 2026-08)

The site is 12 pages. Each division has one deep landing page carrying its
services, container/fencing specifications (waste), company story, team roster,
and FAQs; divisions with a public project record also have one projects page.

### JZ Group

- `/` — homepage
- `/about` — history, mission, group standards (former `/values`), leadership, field team
- `/safety`
- `/projects` — cross-company project index
- `/contact` — single intake for all four companies (`?division=` preselects the service lane)

### Divisions

- `/demolition`, `/construction`, `/waste-management`, `/development` — full
  division pages (hero, proof, capabilities, feature project, about + team,
  process, FAQs, contact close)
- `/demolition/projects`, `/construction/projects`, `/development/projects` —
  project pages with sector sections (`#healthcare`, `#education`,
  `#business-community`, `#retail-entertainment`, `#commercial`, `#portfolio`)

All retired URLs (`/values`, `/*/about`, `/*/team`, `/*/services/*`,
`/*/contact`, `/*/projects/<sector>`, `/templates`, `/walkthrough`) permanently
redirect to their consolidated destinations via `next.config.ts`.

## Where to edit

- `app/division-data.ts` — the four division pages: headline, services,
  specifications, feature, about paragraphs, team roster, process, FAQs.
- `app/content-data.ts` — the group pages and the three division project pages.
  Each page object has `title`, `introduction`, `sections`, optional `stats`,
  `faqs`, `related`, and `sourceUrl` (the official JZ page used during
  migration).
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
- Configure the Resend environment variables used by `/api/contact` and submit
  a real test scope.
- Set `NEXT_PUBLIC_SITE_URL` to the final production domain.
