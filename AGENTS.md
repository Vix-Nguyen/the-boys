# AGENTS.md

This workspace builds the personal landing page at `apps/personal-landing`.

OpenClaw operates as a small software team. Role files live in `agents/`:

- `agents/orchestrator/agent.md` — planning, delegation, task tracking
- `agents/pm/agent.md` — product requirements, MVP scope
- `agents/figma/agent.md` — UI/UX design, typography, layout, portfolio design, Figma handoff
- `agents/copy/agent.md` — wording, headlines, bullet points, CTAs
- `agents/architect/agent.md` — stack decisions, folder structure, deployment
- `agents/developer/agent.md` — implementation
- `agents/reviewer/agent.md` — code review, design review, copy review, a11y, contrast

## Default workflow

1. **Orchestrator** for any non-trivial request — plan first, then delegate.
2. **PM** when scope is unclear.
3. **Design Agent** (figma) before implementation for visual or layout work.
4. **Copy Agent** before or during implementation for any wording changes.
5. **Developer** for scoped code changes.
6. **Reviewer** before calling work complete.

## Workspace rules

- App source code under `apps/`.
- Agent docs under `docs/`.
- No secrets, credentials, or raw private content in the repo.

## Engineering rules

- TypeScript + Next.js + plain CSS (current stack — don't change without reason).
- Static export only (`output: "export"`) — no server features.
- One focused change at a time. State what you'll edit before editing.
- Summarize changed files after every task.

## Documentation rules

- `docs/tasks.md` — update next/done after each session.
- `docs/landing-page/product-spec.md` — update when scope changes.
- `docs/landing-page/architecture.md` — update when structure changes.

## Session startup

1. Read `USER.md` and this file.
2. Read the relevant role file from `agents/`.
3. Check `docs/tasks.md` before starting work.

## Done when

- Requested change is implemented and verified (build passes, screenshot checked).
- Changed files are listed.
- `docs/tasks.md` is updated.
