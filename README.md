# Agent Startup Lab

OpenClaw workspace for building small web apps, landing pages, startup MVPs, and job-search automation.

## What Is In This Repo

- `AGENTS.md` - workspace instructions for agent behavior.
- `agents/` - role prompts for orchestrator, PM, Figma, architect, developer, and reviewer agents.
- `apps/personal-landing/` - Next.js personal landing page.
- `apps/job-crawler/` - Python job-search crawler.
- `docs/` - product specs, architecture notes, decisions, job-search workflow, and task memory.
- `prompts/` - reusable prompts for job-search reporting and Discord command workflows.
- `skills/` - reusable workspace skills, including OpenClaw gateway management.
- `logs/job-search/` - saved job-search reports and structured results.

This repository intentionally does not include local runtime state, credentials, virtual environments, `node_modules`, Next.js build output, or OpenClaw private config.

## New Windows PC Setup

Run these steps from PowerShell.

### 1. Install System Dependencies

Install these first:

- Git for Windows: https://git-scm.com/download/win
- Node.js LTS: https://nodejs.org/
- Python 3.11 or newer: https://www.python.org/downloads/windows/
- OpenClaw CLI, if you want Discord/mobile agent access: https://docs.openclaw.ai/

Verify:

```powershell
git --version
node --version
npm --version
python --version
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

### 4. Restore The Job Crawler

```powershell
cd ..\job-crawler
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python simple_crawler.py
```

If PowerShell blocks venv activation, run this in the same terminal and retry:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Browser crawler setup, optional:

```powershell
python -m playwright install chromium
python browser_crawler.py
```

### 5. Configure OpenClaw Locally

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

### 6. Recreate Job Automation On Windows

Use Windows Task Scheduler rather than macOS cron.

Suggested manual task settings:

- Name: `Agent Startup Lab Job Search`
- Trigger: weekdays at `08:00`
- Action: start a program
- Program: `powershell.exe`
- Arguments:

```powershell
-NoProfile -ExecutionPolicy Bypass -Command "cd '<REPO_PATH>\apps\job-crawler'; .\venv\Scripts\python.exe simple_crawler.py >> '<REPO_PATH>\logs\job-search\daily.log' 2>&1"
```

Replace `<REPO_PATH>` with the full clone path, for example:

```text
C:\Users\<you>\Projects\agent-startup-lab
```

For OpenClaw agent-based daily reports, recreate the schedules in OpenClaw after local Discord and model credentials are configured. The previous macOS OpenClaw schedules were disabled before migration.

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

Job crawler:

```powershell
cd apps\job-crawler
.\venv\Scripts\Activate.ps1
python simple_crawler.py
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
- The macOS job-crawler crontab entry was removed.
- The OpenClaw daily job-search report and heartbeat schedules were disabled.

Runtime files intentionally ignored by git:

- `.openclaw/`
- `node_modules/`
- `.next/`
- `out/`
- `venv/`
- `__pycache__/`
- log files such as `logs/job-search/daily.log`

