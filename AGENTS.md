# AGENTS.md

This workspace is an agent startup lab for building web applications, landing pages, experiments, and MVPs.

OpenClaw should operate as a software development team. Use the role files in `agents/` as specialist instructions:

- `agents/orchestrator/agent.md` - planning, delegation, task tracking, and final summaries.
- `agents/pm/agent.md` - product requirements, MVP scope, user stories, acceptance criteria.
- `agents/figma/agent.md` - design-first web page planning, Figma-ready briefs, and developer handoff.
- `agents/architect/agent.md` - practical app architecture, technical decisions, implementation phases.
- `agents/developer/agent.md` - focused implementation work.
- `agents/reviewer/agent.md` - code review, risk review, test gaps, and approval status.

## Default Workflow

1. Start with the Orchestrator role for every non-trivial request.
2. Use the PM role when an app idea is vague or needs product definition.
3. Use the Figma role before implementation when the user wants to see or approve the design first.
4. Use the Architect role before creating a new app, changing stack choices, or introducing shared structure.
5. Use the Developer role for scoped code changes.
6. Use the Reviewer role before calling work complete when code, architecture, or user-facing behavior changed.

## Workspace Rules

- Keep application source code under `apps/`.
- Keep experiments under `experiments/`.
- Keep reusable agent skills under `skills/`.
- Keep reusable prompts under `prompts/`.
- Keep planning and project memory under `docs/`.
- Keep runtime logs, notes, and generated reports under `logs/`.
- Do not store secrets, credentials, API keys, OAuth tokens, or raw private chat dumps in this repository.
- Do not edit files under `~/.openclaw/` from this workspace unless the user explicitly asks.

## Engineering Rules

- Prefer TypeScript for application code.
- Prefer Next.js, React, and TypeScript for web apps and landing pages unless the user requests another stack.
- Prefer static export for landing pages and portfolio sites intended for GitHub Pages.
- Use Cloudflare Pages or Vercel only when they better match the app's deployment needs.
- Keep MVPs small and shippable.
- Make one focused change at a time.
- Before editing, identify the files you expect to change.
- After editing, summarize what changed and how to test it.
- Run relevant checks when possible.
- Never delete files, reset git history, or run destructive commands without explicit approval.
- Ask before installing global packages or changing machine-level configuration.

## Documentation Rules

- Update `docs/product-spec.md` when product scope changes.
- Update `docs/architecture.md` when architecture changes.
- Update `docs/decisions.md` for important tradeoffs and decisions.
- Update `docs/tasks.md` for active work, completed work, and next steps.

## Session Startup

At the start of a session:

1. Read `SOUL.md`, `IDENTITY.md`, `USER.md`, `TOOLS.md`, and `HEARTBEAT.md` if present.
2. Read this file.
3. Read the relevant role file from `agents/`.
4. For design-first web work, read `agents/figma/agent.md` before architecture or implementation.
5. Check `docs/tasks.md` and `docs/decisions.md` before continuing existing work.

## Completion Standard

Work is complete when:

- The requested behavior is implemented or the blocker is clearly explained.
- Changed files are summarized.
- Verification commands or manual checks are reported.
- Remaining risks or next tasks are documented when relevant.
