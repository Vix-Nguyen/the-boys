# Landing Page — Style Overhaul Overview

## Style roster (final — 4 pages)

| Key | Label | Route | Folder | Status |
|---|---|---|---|---|
| `neo-brutalism` | Neo-Brutalism | `/` | `app/` (root) | Fix CSS scope bleed |
| `minimalist` | Minimalist | `/minimal` | `app/minimal/` | Rebuild — Linear.app dark style |
| `glassmorphism` | Glassmorphism | `/glass` | `app/glass/` | Fix — black gradient bg |
| `vintage` | Vintage | `/vintage` | `app/vintage/` | Fix closing section + responsive |

**Bento Grid (`/bento`) REMOVED.** Delete `app/bento/` folder.

---

## CRITICAL ROOT CAUSE — CSS scope bleed

`app/brutalist.css` has **unscoped global CSS**. Every page inherits it.
This is the source of ALL cross-page style bugs.

**Offending global rules in `brutalist.css`:**

```css
:root { --paper: #fff7df; --page-bg: var(--paper); --text: var(--ink); ... }
html  { background: var(--page-bg); color: var(--text); }
body  { background: ink-grid + var(--page-bg); font-family: var(--font-body); }
main  { width: min(1180px, calc(100% - 32px)); margin: 0 auto; }
h1, h2, h3, p { margin-top: 0; }
ul, li { ... }
.hero, .lede, .eyebrow, .metric, .button, .closing, .university-card, ...
```

**Fix required on Neo-Brutalism page:**
Scope EVERY rule in `brutalist.css` under `.brutalist-page`. Nothing on `:root`, `html`, `body`, bare tags, or bare class names. Move `:root` vars to `.brutalist-page { ... }`. After fix, `html`/`body` have only what `base.css` sets (neutral, transparent).

**Sub-agents for other pages must NOT assume brutalist.css is fixed yet.** Each page's own CSS must defensively override any bleeding global styles (e.g. `background`, `font-family` on their wrapper).

---

## STYLES update required in `data.ts`

Remove bento. New array:

```ts
export type StyleKey = "neo-brutalism" | "minimalist" | "glassmorphism" | "vintage";

export const STYLES = [
  { key: "neo-brutalism", label: "Neo-Brutalism", href: "/",        icon: "✦" },
  { key: "minimalist",    label: "Minimalist",     href: "/minimal", icon: "—" },
  { key: "glassmorphism", label: "Glassmorphism",  href: "/glass",   icon: "◎" },
  { key: "vintage",       label: "Vintage",        href: "/vintage", icon: "❧" },
];
```

Also update `StyleNav.tsx` `currentKey()` — remove bento from route map.
Update `base.css` — remove `[data-page="bento"]` picker theming.

---

## Files to delete

- `app/bento/` (entire folder — page.tsx + bento.css)

---

## Common issues on every page

1. **Background bleed**: Until `brutalist.css` is scoped, other pages may show paper/grid. Each page's CSS must set `background` on its wrapper with enough specificity to override body.

2. **`main` width override**: `brutalist.css` sets `main { width: min(1180px...) }` globally. Other pages that use `<main>` as wrapper will have their width controlled by this. Fix: each page's wrapper class must override `width`/`max-width`/`padding`.

3. **`h1, h2, h3, p` margin reset**: Brutalist removes top-margin globally. Fine if pages do their own spacing — just know it's already 0.

4. **`.closing` class name clash**: Vintage uses `.closing` which matches brutalist's global `.closing` rule (blue bg, thick border, multi-col grid). Either rename vintage's closing section class or scope brutalist first.

5. **`.university-card` class clash**: Same — brutalist defines it globally with ink border + offset shadow. Vintage closing uses it. Rename in vintage to `.edu-crest` or similar.

---

## Done when

- [ ] `data.ts` + `StyleNav.tsx` updated (4 styles, bento removed)
- [ ] `base.css` picker theming cleaned (bento entry removed)
- [ ] `app/bento/` deleted
- [ ] `brutalist.css` fully scoped under `.brutalist-page`
- [ ] All 4 routes confirmed: no paper/grid bleed, correct background
- [ ] `npm run build` passes
