# Architecture

**Stack:** Next.js 16 · React 19 · TypeScript · Plain CSS · Static export

## Routes

| Route | Page |
|---|---|
| `/` | Brutalist (home) |
| `/glass` | Glass |
| `/clean` | Clean |
| `/futuristic` | Futuristic |
| `/vintage` | Vintage |

## Key files

```
app/
  data.ts          # All CV content — edit here only
  layout.tsx       # Root layout + StyleNav picker
  page.tsx         # Brutalist home
  brutalist.css
  glass/           page.tsx + glass.css
  clean/           page.tsx + clean.css
  futuristic/      page.tsx + futuristic.css
  vintage/         page.tsx + vintage.css
  components/
    StyleNav.tsx   # Floating style picker (link-based)
  styles/
    base.css       # Reset + per-page picker theming
public/
  hcmut-logo.svg
```

## CSS isolation

Each page imports its own scoped stylesheet and wraps all content in a class (`.glass-page`, etc.), preventing cross-route style bleed.

## Deployment

- Raw CV PDF: `docs/Nguyen_Nguyen_Vi_s_CV.pdf`
- Design brief: `docs/landing-page/design-brief.md`

Build → `out/` → deploy to GitHub Pages or Cloudflare Pages.
