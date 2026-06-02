# Page Plan: Neo-Brutalism

**Route:** `/`
**Files:** `app/page.tsx` + `app/brutalist.css`
**Wrapper class:** `.brutalist-page`
**Status:** Fix CSS scope bleed — this is the source of all cross-page bugs.

---

## Critical fix: scope all CSS under `.brutalist-page`

`brutalist.css` currently sets global rules on `:root`, `html`, `body`, `main`, bare element
selectors (`h1`, `h2`, `ul`, `li`), and bare class names (`.hero`, `.metric`, `.closing`,
`.university-card`, etc.). These leak into every other page.

**Required changes:**

1. Remove `:root { ... }` block entirely — move all CSS variables inside `.brutalist-page { ... }`
2. Remove `html { background: ...; color: ... }` — let `base.css` control html/body
3. Remove `body { background: ...; font-family: ... }` — let base.css control
4. Remove `* { box-sizing: border-box }` — already in base.css
5. Remove `a { color: inherit }` — already in base.css
6. Change `main { width: ...; margin: 0 auto }` → `.brutalist-page main { ... }`
7. Change `h1, h2, h3, p { margin-top: 0 }` → `.brutalist-page h1, .brutalist-page h2, ...`
8. Change `ul, li { ... }` → `.brutalist-page ul, .brutalist-page li { ... }`
9. Change ALL bare class selectors → `.brutalist-page .classname { ... }`

Scoping pattern:
```css
/* Before */
.hero { min-height: 88vh; display: grid; }

/* After */
.brutalist-page .hero { min-height: 88vh; display: grid; }
```

Do the same for EVERY selector in the file:
`.hero`, `.hero-copy`, `.eyebrow`, `.period`, `.lede`, `.hero-actions`, `.button`,
`.doodle-panel`, `.doodle-card`, `.card-a/b/c/d`, `.doodle-lines`, `.scribble`,
`.metric-strip`, `.metric`, `.section-block`, `.section-heading`, `.section-note`,
`.timeline`, `.timeline-item`, `.company`, `.strength-grid`, `.brutal-card`,
`.skill-wall`, `.skill-group`, `.skill-pill`, `.closing`, `.university-card`.

Also scope `@media` breakpoints — wrap selectors inside with `.brutalist-page .x`.

Also scope `::view-transition-*` rules (can stay global — they're browser API).

---

## What Neo-Brutalism means

Intentional rawness. Thick ink borders, hard offset shadows, warm cream paper,
asymmetric colored accent cards, bold sans headings. NOT ugly by accident.

Palette (move to `.brutalist-page` vars):
```css
.brutalist-page {
  --paper:  #fff7df;
  --ink:    #171717;
  --yellow: #ffd84d;
  --coral:  #ff6b57;
  --mint:   #72e2a7;
  --blue:   #55a7ff;
  ...
}
```

---

## Verification checklist

- [ ] `/glass`, `/minimal`, `/vintage` no longer show paper bg or ink grid
- [ ] `/` itself still looks identical — cream paper, doodle, ink borders
- [ ] No unscoped rules remain (grep for `^\.hero`, `^body`, `^html`, `^:root`)
- [ ] `npm run build` passes
- [ ] Mobile: single-column, no overflow

---

## Done when

- [ ] Every selector in `brutalist.css` scoped under `.brutalist-page`
- [ ] Other pages verified clean (no bleed)
- [ ] Build passes
