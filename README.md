# Agent Startup Lab

OpenClaw workspace for building small web apps, landing pages, and startup MVPs.

## What Is In This Repo

- `AGENTS.md` - workspace instructions for agent behavior.
- `agents/` - role prompts for orchestrator, PM, Figma, architect, developer, and reviewer agents.
- `apps/personal-landing/` - Next.js personal landing page with five distinct visual styles. See [apps/personal-landing/README.md](apps/personal-landing/README.md).
- `docs/landing-page/` - product spec, architecture notes, and design brief for the landing page.
- `docs/tasks.md` - workspace task memory.
- `skills/` - reusable workspace skills, including OpenClaw gateway management.

This repository intentionally does not include local runtime state, credentials, virtual environments, `node_modules`, Next.js build output, or OpenClaw private config.

## New Windows PC Setup

Run these steps from PowerShell.

### 1. Install System Dependencies

Install these first:

- Git for Windows: https://git-scm.com/download/win
- Node.js LTS: https://nodejs.org/
- OpenClaw CLI, if you want Discord/mobile agent access: https://docs.openclaw.ai/

Verify:

```powershell
git --version
node --version
npm --version
```

### 2. Clone The Repository

```powershell
git clone <GITHUB_REPO_URL>
cd agent-startup-lab
```

Replace `<GITHUB_REPO_URL>` with the GitHub URL after this repo is pushed.

### 3. Restore The Landing Page

```powershell
cd apps\personal-landing
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

Build check:

```powershell
npm run build
```

### 4. Configure OpenClaw Locally

OpenClaw credentials and Discord tokens are machine-local. Do not commit them to this repo.

From the repo root:

```powershell
openclaw onboard
openclaw status
```

If you want Discord/mobile access, configure the channel during onboarding, then start the gateway:

```powershell
openclaw gateway run
```

On macOS this repo also has a helper script under `skills/openclaw-gateway/scripts/gateway.sh`, but that shell script is not intended for native Windows PowerShell.

## Common Commands

From repo root:

```powershell
git status
```

Landing page:

```powershell
cd apps\personal-landing
npm run dev
npm run build
```

OpenClaw:

```powershell
openclaw status
openclaw onboard
```

## Migration Notes

Before the current machine was migrated:

- The `apps/personal-landing` dev server on port `3000` was stopped.
- The WebSocket/dev server port `3001` was confirmed inactive.
- The OpenClaw gateway service on port `18789` was confirmed inactive.
- The OpenClaw heartbeat schedule was disabled.

Runtime files intentionally ignored by git:

- `.openclaw/`
- `node_modules/`
- `.next/`
- `out/`
- `venv/`
- `__pycache__/`

