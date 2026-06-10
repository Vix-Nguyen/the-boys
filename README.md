# nguyen-vi-landing-page

Source code and docs for Nguyen Nguyen Vi's personal landing page.

## What Is In This Repo

- `apps/personal-landing/` - Next.js personal landing page.
- `docs/landing-page/` - product spec, design brief, architecture, and retrospective.
- `docs/Nguyen_Nguyen_Vi_s_CV.pdf` - source CV content for the page.

## Setup

```powershell
git clone <GITHUB_REPO_URL>
cd apps\personal-landing
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

Build check (static export):

```powershell
npm run build
```

<<<<<<< Updated upstream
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
=======
## Docs

- [Product spec](docs/landing-page/product-spec.md)
- [Design brief](docs/landing-page/design-brief.md)
- [Architecture](docs/landing-page/architecture.md)
- [Retrospective](docs/landing-page/retrospective.md)

## Agent Team Setup

This repo also showcases an OpenClaw multi-agent dev team setup used to build the landing page:
>>>>>>> Stashed changes

- `AGENTS.md` - main OpenClaw operating file.
- `agents/` - role prompts for orchestrator, PM, Figma, architect, developer, and reviewer agents.
- `skills/openclaw-gateway/` - OpenClaw gateway management skill.
