# Page Plan: Glassmorphism

**Route:** `/glass`
**Files:** `app/glass/page.tsx` + `app/glass/glass.css`
**Wrapper class:** `.glass-page`
**Status:** Fix background color (black gradient), fix bleed.

---

## Decision: Black gradient background

User feedback: vivid purple→pink→teal gradient looks weird with white text.
New target: **dark/black gradient** — frosted glass cards pop better on dark.
Reference: macOS dark mode, visionOS dark UI.

---

## Known bugs to fix

1. **Brutalist body bleed**: `brutalist.css` sets `body { background: paper grid }`.
   The `.glass-page` sets its own `background` which should override body's background
   on the wrapper element — but if `background: linear-gradient(...) fixed` isn't
   overriding completely, add `!important` or ensure specificity wins.
   Safe override:
   ```css
   .glass-page {
     background: linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 40%, #1a0a2e 100%) fixed;
     background-size: cover;
   }
   ```

2. **`main` width bleed**: If `<main>` tag is used as the page wrapper, brutalist's
   `main { width: min(1180px...) }` constrains it. Fix: use a div wrapper OR add
   `width: 100%; max-width: none;` override.

---

## New gradient

Replace the purple→pink→teal with a **dark gradient**:

```css
.glass-page {
  background:
    linear-gradient(135deg, #0a0a0f 0%, #111128 50%, #0d1a0d 100%) fixed;
  background-size: cover;
}
```

Options to choose from (sub-agent picks one that looks best):
- **Dark space**: `#05050f → #0f0f28 → #0a1428`
- **Dark indigo**: `#080814 → #0d0d2e → #14081e`
- **Dark teal-night**: `#060d0d → #0a1428 → #0d0628`

Light blobs overlay (keep existing `::before` pseudo-element) for depth variation.

---

## What Glassmorphism means here

Same as before, but on dark:
- Frosted glass cards: `background: rgba(255,255,255,.08)`, `border: 1px solid rgba(255,255,255,.18)`, `backdrop-filter: blur(24px) saturate(1.8)`
- All text white / `rgba(255,255,255,.7)` — already correct
- Pill buttons: primary = `rgba(255,255,255,.9)` with dark text, ghost = translucent

---

## Layout (unchanged — keep existing structure)

Hero card → metrics strip → experience cards → strengths + skills → education.
Existing `glass.css` layout is correct. Only change: gradient + bug fixes.

---

## Palette

```css
.glass-page {
  --glass:    rgba(255, 255, 255, 0.08);
  --stroke:   rgba(255, 255, 255, 0.18);
  --text:     #ffffff;
  --muted:    rgba(255, 255, 255, 0.65);
}
```

Background: dark gradient (see above).

---

## Done when

- [ ] `/glass` loads with dark gradient background — no paper/grid/purple bleed
- [ ] Frosted glass cards visible and readable on dark bg
- [ ] All sections present (hero, metrics, xp, strengths, skills, edu)
- [ ] Picker shows "◎ Glassmorphism" with frosted theming
- [ ] Mobile: single-column stacking, no overflow
- [ ] Build passes
