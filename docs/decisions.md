# Decisions

## 2026-05-20 - OpenClaw Workspace Layout

Decision: Use root OpenClaw files for runtime context and keep role-specific instructions under `agents/<role>/agent.md`.

Reasoning:

- OpenClaw injects root workspace files into agent context.
- Keeping role prompts in `agents/` makes the team easier to maintain.
- Application code remains separate under `apps/`.

## 2026-05-20 - Daily Job Search Assistant

Decision: Configure job-search work as an OpenClaw cron workflow that reports to Discord instead of building a separate application first.

Reasoning:

- The user wants a daily ranked job report, not an interactive app yet.
- The existing Discord binding is already connected to the working server.
- A reusable profile and prompt keep the workflow easy to adjust without storing secrets or raw private chat dumps.

## 2026-05-20 - Job Hunting Knowledge Base

Decision: Keep job-hunting knowledge in repository docs and prompts rather than relying on one-off Discord messages.

Reasoning:

- OpenClaw can reload the profile, workflow, tracker, and prompt across sessions.
- The user can ask from Discord without repeating salary, location, and role preferences.
- Keeping boundaries explicit prevents accidental applications, recruiter messages, or CV sharing.

## 2026-05-22 - Job Search Self-Improvement Heartbeat

Decision: Add a second daily OpenClaw cron at 09:30 Asia/Ho_Chi_Minh to review job-search quality after the 09:00 report.

Reasoning:

- The 09:00 job should focus on finding and ranking roles.
- The 09:30 heartbeat should review result quality, detect weak patterns, and improve durable search tactics.
- Keeping the loop separate reduces the chance that improvement notes clutter the main job report.

## 2026-05-23 - Web-First Agent Team

Decision: Shift the engineering agents from desktop-first defaults to web-first delivery with Next.js, React, TypeScript, and static deployment as the baseline for landing pages.

Reasoning:

- The next project is a CV-based landing page intended for web deployment.
- GitHub Pages works best with static output, so agents should avoid server-only Next.js features unless another host is selected.
- A dedicated Figma Agent gives the user a design review step before implementation.

## 2026-05-23 - Personal Landing Page Design Preview

Decision: Create a local Next.js preview for the personal landing page before connecting Figma MCP.

Reasoning:

- The user wants to see the design within 8 hours.
- Figma MCP is not connected yet, so a localhost preview is the fastest reviewable artifact.
- The implementation remains static-export friendly for later GitHub Pages deployment.
