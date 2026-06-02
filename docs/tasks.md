# Tasks

## Next — Sub-agent fixes (one agent per page)

Each page has a plan file in `docs/landing-page/pages/`. Read overview first.

### Pre-work (do before spawning agents)
- [x] Remove bento from data.ts STYLES + StyleNav + base.css
- [x] Delete app/bento/ — PENDING (app/bento still exists, delete it)
- [x] Update all plan docs with root cause analysis

### Sub-agent tasks (independent, run in parallel)

- [ ] **Neo-Brutalism** `/` — Scope ALL brutalist.css rules under `.brutalist-page`
      Plan: `docs/landing-page/pages/neo-brutalism.md`
      This fixes bleed for all other pages too.

- [ ] **Minimalist** `/minimal` — Rebuild as Linear.app dark style
      Plan: `docs/landing-page/pages/minimalist.md`
      Replace light #fafafa with dark #0a0a0a, indigo accent, centered hero glow.

- [ ] **Glassmorphism** `/glass` — Change gradient to dark/black
      Plan: `docs/landing-page/pages/glassmorphism.md`
      Replace purple→pink→teal with dark space gradient.

- [ ] **Vintage** `/vintage` — Fix closing section class clash + responsive
      Plan: `docs/landing-page/pages/vintage.md`
      Rename `.closing` → `.v-closing`, verify `.crest` not clashing, fix mobile.

### After all agents done
- [ ] `npm run build` — clean pass
- [ ] Screenshot all 4 routes, verify no bleed
- [ ] Deploy to GitHub Pages
- [ ] (Optional) Animation pass

## Done

- [x] Extract CV content → `app/data.ts`
- [x] Build brutalist home page (`/`)
- [x] Build Glass, Clean, Futuristic, Vintage pages (first pass)
- [x] Floating style picker (StyleNav) — link-based, themed per page
- [x] Static export config + production build verified
- [x] README at `apps/personal-landing/README.md`
- [x] Per-page plan files → `docs/landing-page/pages/`
- [x] Style overhaul — 5 pages first pass
- [x] Rename routes: clean→/minimal, futuristic→/bento (bento later removed)
- [x] Root cause identified: brutalist.css has unscoped global CSS → all bleed
- [x] Decisions: remove bento, minimalist=Linear dark, glass=black gradient
- [x] data.ts + base.css + StyleNav updated (4 styles, bento removed)
