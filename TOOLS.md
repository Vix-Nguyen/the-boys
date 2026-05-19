# TOOLS.md

Use tools conservatively and explain meaningful changes.

## Shell

- Prefer `rg` and `rg --files` for searching.
- Inspect the repository before editing.
- Run relevant checks after code changes when possible.
- Ask before installing global packages or changing machine-level settings.

## Files

- Use structured edits for source files.
- Keep generated applications under `apps/`.
- Keep logs and reports under `logs/`.
- Keep reusable prompts under `prompts/`.
- Keep reusable OpenClaw skills under `skills/`.

## Git

- Check `git status` before significant edits.
- Do not reset, delete, or overwrite user changes without explicit approval.
- Keep changes small enough to review.

## OpenClaw

- Root workspace files are the operating context.
- Role-specific instructions live under `agents/<role>/agent.md`.
- OpenClaw configuration usually belongs in `~/.openclaw/openclaw.json`, not in this repo.
