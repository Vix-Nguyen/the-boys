# Page Plan: Vintage

**Route:** `/vintage`
**Files:** `app/vintage/page.tsx` + `app/vintage/vintage.css`
**Wrapper class:** `.vintage-page`
**Status:** Fix closing section (class clash + responsive) + bleed.

---

## Known bugs

### Bug 1: `.closing` class clash with brutalist.css

`brutalist.css` defines `.closing` globally:
```css
.closing {
  display: grid;
  grid-template-columns: minmax(0,1fr) auto auto;
  background: var(--accent-4);   /* blue */
  border: 4px solid var(--ink);
  box-shadow: var(--shadow-lg);
  ...
}
```

`vintage/page.tsx` uses `className="closing"` on its closing section. Result: blue background,
thick ink border, multi-column grid — looks like brutalist card on vintage page.

**Fix:** Rename vintage's closing section class to something unique:
- `className="closing"` → `className="v-closing"` (or `edu-closing`, `edu-section`)
- Update `vintage.css` selector accordingly: `.vintage-page .v-closing { ... }`

### Bug 2: `.university-card` class clash

`brutalist.css` defines `.university-card` globally with ink border + offset shadow.
Vintage page uses `className="crest"` (not `university-card`) — verify this is the case.
If page.tsx uses `.university-card`, rename it to `.edu-crest`.

Check `app/vintage/page.tsx`:
```tsx
<div className="crest" ...>   ← safe, not clashing
```
If it says `university-card` instead, rename.

### Bug 3: Background bleed

`brutalist.css` sets `html { background: #fff7df }` and `body { background: paper grid }`.
`.vintage-page` sets its own background but may not override `body` fully on scroll or
short-content pages.

**Fix:** Add explicit override on wrapper:
```css
.vintage-page {
  background:
    url("data:image/svg+xml,...") repeat,
    #ece2cd;
  /* Already set — verify it renders without paper grid showing */
}
```

Also: wrap page in `<main className="vintage-page">` NOT `<div>`. The global `main { width: ... }`
from brutalist.css will constrain it. Fix by overriding in css:
```css
.vintage-page {
  width: 100%;
  max-width: none;
}
.vintage-page .wrap {
  width: min(960px, calc(100% - 40px));
  margin: 0 auto;
}
```

### Bug 4: University section responsive problem

The `.crest` / `.closing` section layout at mobile widths. Check current markup in page.tsx:

```tsx
<section className="closing">
  <div className="crest">...</div>
  <h2>...</h2>
  <p>...</p>
  <a className="btn primary">Let's talk</a>
</section>
```

And css:
```css
.vintage-page .closing { text-align: center; padding: 50px 20px 10px; }
.vintage-page .closing .crest { display: grid; place-items: center; gap: 8px;
  width: 120px; height: 120px; margin: 0 auto 22px; border: 2px solid var(--brown); }
```

Issues:
- `.closing` class gets brutalist styles (blue bg, multi-col) if brutalist not scoped
- Fix: rename to `.v-closing` as above
- Mobile: the `.crest` box at 120×120px is fine, but `margin: 0 auto` needs `display: block`
  parent. Verify `.v-closing` is `text-align: center` and crest centers properly.

---

## What Vintage means here (unchanged)

Editorial print 1890–1930. Aged cream `#ece2cd` + grain texture. Georgia serif.
Masthead, drop cap, two-column intro, ornamental section dividers, ledger metrics.

---

## Sections to verify all work

- [ ] Masthead: "THE ENGINEERING CHRONICLE" + name + ❦ role · location ❦
- [ ] Intro: two-column prose with drop cap on first letter
- [ ] By the Numbers: 5-col ledger
- [ ] Experience: dated articles with dotted dividers
- [ ] Strengths: two-column prose
- [ ] Skills: typeset list with dot separators
- [ ] Closing (renamed `.v-closing`): crest + degree + highlights + CTA — NO brutalist styles

---

## Responsive checks

At ≤720px:
- `.intro`: `columns: 1`
- `.strengths`: `columns: 1`
- `.ledger`: `repeat(2,1fr)`
- `.article`: single column
- `.skill-entry`: single column
- `.v-closing .crest`: centered, visible, correct size

---

## Done when

- [ ] `/vintage` loads with cream parchment — no paper grid bleed from brutalist
- [ ] Closing section: cream background, serif, NO blue/ink-border brutalist styling
- [ ] All sections present and correctly styled
- [ ] Picker shows "❧ Vintage" with serif theming
- [ ] Mobile: two-column sections collapse, crest centered, no overflow
- [ ] Build passes
