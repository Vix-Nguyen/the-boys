# Personal Landing Page Architecture

## Recommended Stack

- Next.js
- React
- TypeScript
- Plain CSS for the first visual pass
- Static export for GitHub Pages compatibility

## Rendering And Deployment Mode

Use static generation only.

Configuration:

- `output: "export"`
- `images.unoptimized: true`
- `trailingSlash: true`

This keeps the site compatible with GitHub Pages and other static hosts such as Cloudflare Pages.

## Folder Structure

```text
apps/personal-landing/
  app/
    layout.tsx
    page.tsx
    styles.css
  public/
  next.config.mjs
  package.json
  tsconfig.json
```

## Main Modules

- `app/layout.tsx`: metadata and root document structure.
- `app/page.tsx`: static CV content and section composition.
- `app/styles.css`: doodle/brutalist visual system, responsive rules, and design tokens.

## Content Source

- Raw CV PDF: `/Users/macos/Downloads/Nguyen_Nguyen_Vi_s_CV.pdf`
- Extracted profile summary: `docs/job-search-profile.md`
- Design brief: `docs/landing-page/design-brief.md`

## Security And Privacy

- No backend and no user data collection in the MVP.
- Contact links are static.
- Avoid embedding secrets, private phone-number-heavy variants, or raw PDF content in public files unless explicitly approved.

## Implementation Phases

1. Build local design preview.
2. Review visual direction and content priority.
3. Add final assets, photo, or generated visual if desired.
4. Move or copy the app into a clean public repository.
5. Deploy static export via GitHub Pages or Cloudflare Pages.
