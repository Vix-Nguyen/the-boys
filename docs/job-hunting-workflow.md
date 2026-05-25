# Job Hunting Workflow

This document is the operating guide for OpenClaw job-hunting work in this workspace.

## Goal

Help Nguyen Nguyen Vi find suitable software engineering jobs and prepare follow-up actions while keeping the user in control of applications and recruiter messages.

## Daily Workflow

1. Read `AGENTS.md`.
2. Read `docs/job-search-profile.md`.
3. Read `docs/job-hunting-workflow.md`.
4. Read `docs/job-tracker.md` to avoid repeating already rejected or already-reported roles.
5. Read `docs/job-seen-jobs.md` to avoid reporting jobs the user already knows.
6. Read `docs/job-search-improvement-loop.md` for the latest search tactics.
7. Search for fresh jobs.
8. Score each job using the profile ranking guidance.
9. Add newly reported jobs to `docs/job-seen-jobs.md` when file writes are available.
10. Save the report under `logs/job-search/` when file writes are available.
11. Report the best new matches to Discord.
12. Do not apply, send messages, upload CVs, or share personal details unless the user explicitly asks.

## Durable Context

Discord chat history is useful when available, but it is not the source of truth for job-search continuity.

For every job-search report:

- Save the final human-readable report to `logs/job-search/YYYY-MM-DD-report.md`.
- Save structured candidates to `logs/job-search/YYYY-MM-DD-results.json`.
- Add all newly reported public job links to `docs/job-seen-jobs.md`.
- Keep private recruiter conversations, raw private chat dumps, credentials, and CV submissions out of the repository.

For follow-up requests such as "job #2 is expired" or "replace #3 and #5":

1. Read the latest matching report in `logs/job-search/`.
2. Use the numbered jobs from that saved report as the reference list.
3. Verify the reported job links are still open before reusing them.
4. Search for replacement jobs posted or refreshed within the last 14 days.
5. Save any replacement report or correction notes under `logs/job-search/`.
6. Add replacement jobs to `docs/job-seen-jobs.md`.

## Source Strategy

Primary sources:

- ITviec: Vietnam software roles, useful salary and tech-stack signals.
- TopCV: broad Vietnam listings, useful for Ho Chi Minh City and local company roles.
- LinkedIn Jobs: useful for multinational, remote, and recruiter-posted roles.

Secondary sources:

- VietnamWorks, Wellfound, Remote OK, We Work Remotely, company career pages, and recruiter posts when they produce clearly relevant results.

Source rules:

- Prefer direct job pages over generic search result pages.
- Prefer postings with clear title, company, location, work mode, and salary.
- Prefer jobs posted or refreshed within the last 14 days.
- Do not fill the main ranked list with jobs from previous reports.
- If salary is hidden, keep the job only when the skill and level match is strong.
- If a source requires login or blocks scraping, summarize only public information and mark the limitation.
- Do not bypass login walls, captchas, rate limits, or site protections.

## Search Queries

Use combinations of:

- `Python Django FastAPI React TypeScript Ho Chi Minh`
- `Full Stack Engineer Python React Ho Chi Minh`
- `Backend Engineer Python Django Vietnam remote`
- `Software Engineer FastAPI React Vietnam`
- `AI automation engineer Python React remote`
- `Internal tools engineer Python React`
- `Odoo Python developer Ho Chi Minh`
- `Django developer 1200 1500 USD Vietnam`
- `React TypeScript Python developer Ho Chi Minh`

## Job Quality Filters

Strong match:

- Python/Django/FastAPI backend plus React/TypeScript frontend.
- Full-stack or backend-heavy roles for 3-5 years experience.
- AI tooling, automation, workflow systems, internal tools, B2B SaaS, logistics, manufacturing, accounting, or enterprise systems.
- Ho Chi Minh City, Vietnam remote, or remote-friendly to Vietnam timezone.
- Salary public and close to USD 1,200-1,500 gross/month or VND 31m-38m gross/month.

Weak match:

- Requires mostly Java, .NET, PHP, mobile, embedded, or WordPress.
- Requires senior/staff scope beyond current profile without strong overlap.
- Salary clearly below target.
- Vague job descriptions with no stack or responsibility detail.

Reject:

- Internship, fresher, junior-only roles.
- Roles requiring relocation outside Vietnam unless remote is clearly allowed.
- Jobs asking for application fees or suspicious personal information.
- Recruiter spam with no company, no role detail, or unclear employment type.

## Discord Report Standard

Keep reports concise and phone-readable.

For each job include:

- Rank
- Title and company
- Link
- Location and work mode
- Salary if available
- Match score
- Why it matches
- Concern or gap

End with:

- Best single next action
- Any missing information needed from the user

## User Approval Boundaries

OpenClaw may:

- Research jobs.
- Rank jobs.
- Draft application notes.
- Draft recruiter messages.
- Suggest CV/resume changes.
- Track jobs in `docs/job-tracker.md` when asked.
- Save generated job-search reports under `logs/job-search/`.
- Improve search tactics in `docs/job-search-improvement-loop.md`.
- Add newly reported public job links to `docs/job-seen-jobs.md` to prevent duplicate daily reports.

OpenClaw must ask before:

- Applying to a job.
- Sending a recruiter or company message.
- Uploading or sharing the CV.
- Editing the CV file.
- Storing private recruiter messages or raw chat dumps.
- Installing new global tools or changing machine-level config.
