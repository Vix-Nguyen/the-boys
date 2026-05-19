# Architecture

## Workspace Architecture

This repository is an OpenClaw workspace for building applications with an agent team.

## Directory Structure

- `AGENTS.md` - main OpenClaw operating instructions.
- `SOUL.md` - team behavior and boundaries.
- `IDENTITY.md` - workspace identity.
- `USER.md` - user context.
- `TOOLS.md` - local tool guidance.
- `HEARTBEAT.md` - resume checklist.
- `agents/` - role-specific agent instructions.
- `apps/` - generated application source code.
- `docs/` - product, architecture, roadmap, task, and decision records.
- `experiments/` - prototypes and throwaway explorations.
- `logs/` - reports and run logs.
- `prompts/` - reusable prompts.
- `skills/` - reusable OpenClaw skills.

## Default App Stack

- Electron
- React
- TypeScript
- Vite
- Local-first storage unless the app requires a backend
