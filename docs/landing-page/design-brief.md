# Personal Landing Page Design Brief

## Design Goal

Design a recruiter-friendly personal landing page with doodle/brutalist energy: heavy outlines, hand-drawn accents, off-grid cards, high-contrast panels, and playful technical diagrams. The page should feel memorable without hiding the actual CV content.

## Target Audience

- Recruiters and hiring managers scanning quickly.
- Engineering leads evaluating concrete impact.
- Startup teams looking for practical full-stack and AI automation capability.

## Visual Direction

- Style: doodle brutalism, inspired by playful product sites like PostHog.
- Mood: sharp, technical, confident, slightly scrappy.
- Layout: asymmetric cards, thick borders, sticky-note labels, hand-drawn arrows, code-like tags.
- Color: off-white paper background, black ink, warm yellow, coral, mint, and electric blue accents.
- Typography: bold display heading paired with readable sans-serif body text.

## First Viewport Concept

Desktop:

- Left: huge name, role, one-line positioning, and CTAs.
- Right: doodle panel showing a workflow board with small labels: `React`, `Django`, `FastAPI`, `AI Workflows`, `Cloud`.
- Bottom strip: quick proof metrics.

Mobile:

- Name and role first.
- Doodle panel below the CTA.
- Metrics become stacked tiles.

## Section Wireframe

1. Hero
   - Name: Nguyen Nguyen Vi
   - Role: Full-stack Software Engineer
   - Positioning: Building enterprise web systems, AI workflows, and automation-heavy tools.
   - CTAs: Email, GitHub, LinkedIn

2. Proof Metrics
   - 4 years experience
   - 14 departments served
   - 100 active internal users
   - 400 daily commerce transactions
   - 97% test coverage on Odoo modules

3. Experience Timeline
   - Glacis Inc: founding software engineer, AI logistics platform
   - Bosch Global Software Technologies Vietnam: manufacturing/accounting/internal LLM systems
   - Novobi JSC: Odoo customization and commerce integrations

4. Selected Strengths
   - AI workflow systems
   - Enterprise internal tools
   - Full-stack product delivery
   - Production deployments

5. Skill Wall
   - Backend
   - Frontend
   - AI and workflows
   - Cloud and DevOps
   - Databases

6. Education and Certificates
   - HCMUT Computer Science and Engineering
   - Azure Data Engineer Associate
   - Programming with Google Go
   - Machine Learning
   - Zalo AI Challenge honorable mention, Top 12

7. Contact
   - Email
   - GitHub
   - LinkedIn

## Components

- Hero headline block
- Doodle workflow panel
- Metric tile
- Timeline item
- Brutalist card
- Skill pill
- Contact button
- Section label

## Design Tokens

- Paper: `#fff7df`
- Ink: `#171717`
- Yellow: `#ffd84d`
- Coral: `#ff6b57`
- Mint: `#72e2a7`
- Blue: `#55a7ff`
- Lavender: `#bda7ff`
- Border: 3px solid ink
- Radius: 0-8px, mostly squared
- Shadow: 6px 6px 0 ink

## Typography Notes

- Use oversized type only for the name and major section titles.
- Body text should be regular weight with comfortable line height.
- Cards should use bold only for titles and short labels.
- Supporting descriptions should be smaller, calmer, and easier to scan.
- Target body line length: 45-75 characters where possible.

## Asset Notes

- HCMUT logo is stored locally at `apps/personal-landing/public/hcmut-logo.svg`.
- Source: Wikimedia Commons file `HCMCUT.svg`.
- Review logo usage before final public deployment if brand rules require an official asset from HCMUT.

## Figma Build Steps

1. Create desktop frame: 1440 x 1800.
2. Create mobile frame: 390 x 2200.
3. Add paper background.
4. Define color styles from the tokens above.
5. Define text styles: Display, Section title, Body, Label.
6. Build hero block and doodle workflow panel.
7. Convert repeated blocks into components: MetricTile, TimelineItem, SkillPill, ContactButton.
8. Assemble sections top to bottom.
9. Create mobile variants by stacking cards and reducing hero type scale.
10. Export developer handoff with spacing, colors, and section order.

## Developer Handoff Notes

- Implement with Next.js static export.
- Keep all content local and static.
- Use semantic sections and accessible link labels.
- Avoid image optimization features that break static GitHub Pages export.
- Doodle graphics can be CSS/SVG primitives in the first pass.
