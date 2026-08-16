# pranavpulipati.com

Personal site. Next.js App Router, TypeScript, Tailwind v4, statically exported.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

`out/` is a plain folder of HTML. It can be dropped on any static host with no server.

## Layout

```
app/
  layout.tsx              fonts, metadata, nav, footer
  page.tsx                homepage
  work/[slug]/page.tsx    the three case studies
  archive/page.tsx        everything else
  globals.css             the whole design system
components/
  blocks.tsx              pipeline, layers, table, callout, block dispatcher
  media.tsx               framed screenshots and the evidence grid
  Nav.tsx, Footer.tsx, RevealObserver.tsx
content/
  projects.ts             the three case studies, as data
  site.ts                 archive, awards, about, contact
  SOURCE-OF-TRUTH.md      where every claim came from
public/assets/            screenshots and evidence
```

Case studies are data, not JSX. A `Block` union drives the renderer, so adding a section to a
project means adding an object to `content/projects.ts`.

## Content rules

`content/SOURCE-OF-TRUTH.md` records every load-bearing claim, its source, and whether it
survived checking. Three rules the site follows:

- Repositories are the source of truth for implementation, deployments for current behaviour,
  and the resume for education, roles and awards.
- Where sources disagree, the conflict is recorded rather than silently resolved. Figures that
  exist only in the resume are labelled "from my records" on the page.
- Nothing is stated more strongly than its source. A photograph at an institute evidences a
  visit, not an endorsement.

Read it before editing copy.

## Design

Warm paper, ink, one ochre accent. Fraunces for display, Archivo for text, IBM Plex Mono for
labels and metadata. The visual idea is a technical dossier: hairline rules, filed and numbered
work, provenance shown rather than hidden.

Diagrams are drawn in HTML from the real architecture. No mockups, no fabricated screenshots.

## Motion

CSS transitions driven by one `IntersectionObserver` in `RevealObserver.tsx`. No animation
library.

Reveals are progressive enhancement. Content is visible by default and only starts hidden once
the observer adds `.reveal-ready`, with a 2.5s failsafe that reveals everything regardless. The
page is fully readable with JavaScript disabled, and `prefers-reduced-motion` disables the lot.

## Checks

The site was verified with Playwright against the running app:

- Accessibility: one `h1` per page, no heading-level jumps, every image has alt text, every
  control has an accessible name, visible focus throughout, logical tab order.
- Responsive: 390, 834 and 1512 wide with no horizontal overflow.
- Functional: mobile menu opens, closes on Escape, and navigates. Every internal link resolves.
- Degradation: all content present with JavaScript disabled and under reduced motion.
