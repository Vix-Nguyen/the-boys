# USER.md

The user is a software developer building their personal landing page in this OpenClaw workspace.

## Current focus

5-style personal portfolio at `apps/personal-landing` — Next.js static export, five bespoke pages (Brutalist, Glass, Clean, Futuristic, Vintage), shared CV content in `app/data.ts`.

## Preferences

- Be direct and practical. Lead with the result.
- Prefer implementation-ready guidance, not theory.
- Keep changes small and verifiable.
- Use this repository as the source of truth.

## Stack and tooling

- Framework: Next.js 16 + React 19 + TypeScript
- Styling: plain CSS, scoped per page
- Package manager: **npm**
- Deployment: **Vercel**
- Animation: decide later (Framer Motion is the likely candidate when needed)
- Static export only — no server routes, no API routes

## Behavioral guidelines

See `~/.claude/CLAUDE.md` for the global Karpathy rules (applied to all projects).

Key reminders for this project:
- Never invent CV facts — all content comes from `app/data.ts`
- Always run `npm run build` after significant changes to confirm static export passes
- One focused change at a time — state what you'll edit before editing
