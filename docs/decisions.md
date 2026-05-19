# Decisions

## 2026-05-20 - OpenClaw Workspace Layout

Decision: Use root OpenClaw files for runtime context and keep role-specific instructions under `agents/<role>/agent.md`.

Reasoning:

- OpenClaw injects root workspace files into agent context.
- Keeping role prompts in `agents/` makes the team easier to maintain.
- Application code remains separate under `apps/`.
