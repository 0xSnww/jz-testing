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

## Project Structure

- `app/content-data.ts`: approved draft copy, source URLs, contacts, and group-page sections
- `app/division-data.ts`: division services, project records, teams, process, and FAQs
- `app/[division]/`: shared route generator for the four division pages
- `app/`: Next.js pages, global styling, metadata, and sitemap
- `components/`: shared and division-specific interface components
- `public/`: approved draft media and brand assets used by the site
- `tests/`: Playwright desktop, mobile, and accessibility checks

See `CONTENT-HANDOFF.md` for the complete page map, image-placeholder workflow, and launch verification list. Public claims, project media, contact details, and final division names should be reconfirmed with JZ before launch.
