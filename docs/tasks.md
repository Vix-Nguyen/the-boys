# Tasks

## Active

### Job Search Assistant
- [x] Extract CV summary for job matching.
- [x] Create job-search profile under `docs/`.
- [x] Create reusable daily job-search prompt under `prompts/`.
- [x] Create OpenClaw cron job to report matched jobs to Discord.
- [x] Add job-hunting workflow, tracker, Discord command prompts, and log folder guidance.
- [x] Add job-search improvement loop and daily heartbeat plan.
- [x] Schedule daily job-search heartbeat at 09:30 Asia/Ho_Chi_Minh.
- [x] Add seen-jobs registry so daily reports prioritize new jobs.
- [ ] Run or verify the first job-search report. Manual run on 2026-05-20 timed out during model startup; cron was updated to use `openrouter/free`, low thinking, 1800s timeout, and Discord failure alerts.
- [ ] Decide whether to build a lightweight job collector script for ITviec and TopCV to reduce live-agent timeout risk.

### OpenClaw Operations
- [x] Add `skills/openclaw-gateway` for start, stop, restart, and status checks.
- [x] Update engineering agents to web-first Next.js defaults and add Figma Agent.

### Personal Landing Page
- [x] Extract raw CV content from `/Users/macos/Downloads/Nguyen_Nguyen_Vi_s_CV.pdf`.
- [x] Create design brief for doodle/brutalist CV landing page.
- [x] Create local Next.js static-export preview under `apps/personal-landing`.
- [x] Verify production build.
- [x] Install typography skill and revise text hierarchy.
- [x] Add HCMUT logo to the education section.
- [x] Add landing-page retrospective.
- [ ] Review localhost preview and decide visual/content revisions.
- [ ] Connect Figma MCP or translate approved preview into a Figma file.
- [ ] Add animation after static hierarchy is approved.

### In Progress
- Test WebSocket server
- [x] Server running on port 3001
- [x] Frontend running on port 3000

### Done
- [x] Create product spec for chat app
- [x] Design architecture (client-server)
- [x] Scaffold Electron + React + TypeScript app
- [x] Implement WebSocket server
- [x] Build chat UI components

## Next

- Define the first application idea.
- Create Figma-ready design brief for the CV landing page.
- Create a product spec for the selected app.
- Choose the app architecture and scaffold it under `apps/`.

## Done

- Set up OpenClaw workspace agent-team files.
- Created role files for Orchestrator, PM, Figma, Architect, Developer, and Reviewer.
