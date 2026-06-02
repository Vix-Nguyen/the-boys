# Personal Landing Page — Vi Nguyen

A personal portfolio site for **Vi Nguyen**, a full-stack software engineer (React/TypeScript,
Python/Django/FastAPI, cloud, AI automation). The same CV is presented through **five distinct,
self-contained visual styles** the visitor can switch between.

## What this project is

A single-page CV/portfolio, reimagined as **five bespoke pages** — not five color themes of one
layout, but five genuinely different designs (layout, components, typography, motion-feel), each
built to show off one aesthetic at its best. Every page renders the **same real CV facts** from a
shared data file, so content stays consistent and truthful while presentation changes completely.

Built as a **Next.js static export** — deployable to GitHub Pages or any static host.

## The five styles

| Route | Style | Signature treatment |
|---|---|---|
| `/` | **Brutalist** (home) | Thick ink borders, hard offset shadows, doodle workflow panel, asymmetric colored cards. |
| `/glass` | **Glass (iOS)** | Vivid gradient backdrop, frosted blurred panels, bento-grid metrics, pill buttons. |
| `/clean` | **Clean (Linear)** | Near-black, centered, indigo glow behind a gradient name, hairline dividers, feature rows. |
| `/futuristic` | **Futuristic** | Space grid + neon glow, monospace HUD panels with corner brackets, dashboard readout, terminal log entries. |
| `/vintage` | **Vintage** | Aged paper + grain, serif masthead, drop-cap two-column intro, ledger metrics, ornamental rules. |

A floating **style picker** (top-right) appears on every page, links between all five, and
restyles itself to match the page it sits on.

## Project structure

```
app/
  data.ts                  # Single source of truth — all CV content (no invented facts)
  layout.tsx               # Root layout: global base CSS + floating StyleNav
  page.tsx                 # / — Brutalist home
  brutalist.css            # Brutalist styles, scoped under .brutalist-page
  glass/      page.tsx + glass.css        # scoped under .glass-page
  clean/      page.tsx + clean.css        # scoped under .clean-page
  futuristic/ page.tsx + futuristic.css   # scoped under .futuristic-page
  vintage/    page.tsx + vintage.css      # scoped under .vintage-page
  components/
    StyleNav.tsx           # Link-based style picker; themed per page via [data-page]
  styles/
    base.css               # Reset + shared StyleNav styles + per-page picker theming
public/
  hcmut-logo.svg           # University logo asset
```

### Key design decisions

- **CSS isolation** — every page's stylesheet is scoped under a wrapper class
  (`.glass-page`, `.clean-page`, …). Next.js bundles CSS globally, so this scoping prevents any
  cross-route style bleed.
- **Shared content** — `app/data.ts` exports `profile`, `metrics`, `experiences`, `strengths`,
  `skillGroups`, and `education`. All five pages import and render it differently.
- **Static-first** — `next.config.mjs` uses `output: "export"` + `trailingSlash: true`; the build
  emits one HTML file per route (`out/index.html`, `out/glass/index.html`, …).
- **Fully static pass** — no cross-style transition or in-page animation in the current version
  (intentionally deferred).

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000  (try /, /glass, /clean, /futuristic, /vintage)
```

## Building / deploying

```bash
npm run build    # static export → ./out
```

The `out/` directory is a fully static site. Deploy it to GitHub Pages, Cloudflare Pages, Vercel,
or any static host.

## Editing content

Update `app/data.ts` only — all five pages pick up the change automatically. Keep it factual: do
not invent employers, dates, or credentials.
