# Page Plan: Minimalist

**Route:** `/minimal`
**Files:** `app/minimal/page.tsx` + `app/minimal/minimal.css`
**Wrapper class:** `.minimalist-page`
**Status:** Rebuild — replace current light minimal with Linear.app dark style.

---

## Decision: Linear.app dark style

User feedback: current Minimalist page has brutalist component bleed + too light.
New target: **Linear.app** — dark, precise, engineering-grade. One accent, hairline borders,
spotlight glow behind hero, Inter font tight-tracked.

---

## Known bugs to fix first

1. **Brutalist bleed**: Until `brutalist.css` is scoped (neo-brutalism sub-agent task), this
   page must defensively override any leaking global styles on its wrapper:
   ```css
   .minimalist-page {
     background: #0a0a0a !important;  /* override body grid bleed */
     font-family: Inter, ui-sans-serif, system-ui, sans-serif;
   }
   ```
   Also override `main` width bleed:
   ```css
   .minimalist-page { display: block; width: 100%; max-width: none; }
   ```
   (The global `main { width: min(1180px...) }` shrinks the wrapper if it's a `<main>` tag.
   Wrap with a div or override explicitly.)

2. **`.minimalist-page .wrap`**: Use a non-conflicting inner container, not `main` tag for the
   constraint. Or set `width: 100%` on `minimalist-page` and constrain inside `.wrap`.

---

## What Linear.app Minimalist means

- Background: near-black `#0a0a0a`
- Surface: `#111111` panels with `1px solid rgba(255,255,255,.08)` borders
- Font: Inter or `-apple-system`, tight tracking, white text
- Accent: indigo `#5e6ad2` (Linear's exact brand color)
- Hero: centered, radial indigo glow behind name, gradient-fade white text
- No shadows, no color blocks, no decoration
- Sections: uppercase muted labels, feature-row experience, hairline dividers

---

## Palette

```css
.minimalist-page {
  --bg:     #0a0a0a;
  --panel:  #111111;
  --line:   rgba(255, 255, 255, 0.08);
  --text:   #ededed;
  --muted:  #6b7280;
  --accent: #5e6ad2;
}
```

---

## Layout

```
┌──────────────────────────────────────┐
│  HERO — centered, 120px top pad      │
│  radial indigo glow behind name      │
│  gradient-fade name (white→60%)      │
│  muted role + location               │
│  CTA: pill buttons (ghost + solid)   │
├──────────────────────────────────────┤
│  METRICS — 5-col, hairline borders   │
├──────────────────────────────────────┤
│  EXPERIENCE — label + feature rows   │
│  2-col: 160px date | content         │
├──────────────────────────────────────┤
│  STRENGTHS — 2×2 dark panel grid     │
├──────────────────────────────────────┤
│  SKILLS — label + tag rows           │
├──────────────────────────────────────┤
│  CLOSING — dark panel, radial glow   │
└──────────────────────────────────────┘

Max width: 880px centered.
```

---

## CSS implementation

```css
.minimalist-page {
  background: var(--bg);
  color: var(--text);
  min-height: 100dvh;
  font-family: Inter, -apple-system, ui-sans-serif, system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

/* Defensive override — brutalist.css sets main{width:...} globally */
.minimalist-page .wrap {
  width: min(880px, calc(100% - 40px));
  margin: 0 auto;
}

/* Hero radial glow */
.minimalist-page .hero {
  position: relative;
  text-align: center;
  padding: 150px 0 90px;
  overflow: hidden;
}
.minimalist-page .hero::before {
  content: "";
  position: absolute;
  top: -10%; left: 50%;
  transform: translateX(-50%);
  width: 760px; height: 520px;
  max-width: 120vw;
  background: radial-gradient(ellipse at center, rgba(94,106,210,.4) 0%, transparent 62%);
  filter: blur(20px);
  pointer-events: none;
  z-index: 0;
}
.minimalist-page .hero > * { position: relative; z-index: 1; }

/* Gradient-fade name */
.minimalist-page .hero h1 {
  font-size: clamp(2.6rem, 6vw, 4.6rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  background: linear-gradient(180deg, #fff 30%, rgba(255,255,255,.65));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

Sections, buttons, skills: same pattern as old clean page but scoped under `.minimalist-page`.
Tags use `background: #16171a; border: 1px solid var(--line)`.

---

## DO NOT reuse

- Any class from brutalist.css (`.hero`, `.lede`, `.button`, `.metric`, `.closing`, etc.)
- Even if class names match — use new names or scope fully under `.minimalist-page`

---

## Responsive

At ≤720px:
- `metrics`: `repeat(2,1fr)`, 5th metric spans full row
- `xp-entry`: single column
- `strengths`: single column
- `skill-row`: single column

---

## Done when

- [ ] `/minimal` loads dark `#0a0a0a` background — no paper/grid bleed
- [ ] Radial glow behind centered gradient-fade hero name
- [ ] All sections present + scoped under `.minimalist-page`
- [ ] Picker shows "— Minimalist" with dark theming
- [ ] Mobile: no overflow, readable
- [ ] Build passes
