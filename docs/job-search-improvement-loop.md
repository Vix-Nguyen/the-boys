# Job Search Improvement Loop

This document defines how OpenClaw should improve job-search quality over time.

## Goal

Make each daily job report more useful than the last by learning from:

- Good matches found in prior reports.
- Weak or suspicious matches.
- Repeated low-value sources.
- User feedback in Discord.
- Jobs added to or rejected in `docs/job-tracker.md`.
- Jobs already recorded in `docs/job-seen-jobs.md`.

## Daily Heartbeat

Run after the daily job report.

1. Read `docs/job-search-profile.md`.
2. Read `docs/job-hunting-workflow.md`.
3. Read `docs/job-tracker.md`.
4. Read `docs/job-seen-jobs.md`.
5. Inspect recent job-search logs in `logs/job-search/` when available.
6. Inspect recent Discord report output when accessible, but use saved files in `logs/job-search/` as the durable source of truth.
7. Identify what made the latest results strong or weak.
8. If repeated jobs appeared in the main ranked list, add or normalize them in `docs/job-seen-jobs.md`.
9. Update this file only when a durable search improvement is found.
10. Update `docs/job-tracker.md` only when the user explicitly asked to track, reject, or mark a job.
11. Report a concise heartbeat summary to Discord DM.

## Improvement Backlog

- Build a lightweight collector for ITviec and TopCV so the report depends less on live model browsing.
- Save each daily report to `logs/job-search/YYYY-MM-DD-report.md`.
- Save structured candidates to `logs/job-search/YYYY-MM-DD-results.json`.
- Add duplicate detection by normalized company, title, and URL.
- Add freshness checks for reposts and expired job links.
- **Add explicit salary thresholds: filter out jobs below 80% of target salary unless stack/level is exceptional.**
- **Add posting age detection: flag jobs older than 90 days as potentially stale.**
- **Increase remote preference weighting: prioritize jobs with remote/hybrid options over onsite-only.**

## Current Search Tactics

- Favor Python/Django/FastAPI plus React/TypeScript roles.
- Include AI automation, workflow systems, internal tools, B2B SaaS, logistics, manufacturing, accounting, and enterprise systems.
- Treat salary as a ranking signal, not a hard filter, when the stack and level are strong.
- Prefer direct company or job-board links over aggregator pages.
- Mark LinkedIn limitations clearly if login or public access blocks detail.
- Exclude jobs already listed in `docs/job-seen-jobs.md` from the main ranking unless there is a meaningful update.
- Use saved reports and structured results under `logs/job-search/` to resolve follow-up references like numbered jobs from earlier Discord reports.
- Use `site:` searches with freshness terms such as `posted today`, `this week`, `new`, `remote`, and source-specific date filters when available.
- **Prioritize remote/hybrid roles over onsite-only when scores are otherwise equal.**
- **Exclude jobs with salary < 80% of target ($960/month) unless exceptional stack/level match.**
- **Flag jobs older than 90 days as stale and require confirmation.**

## Quality Signals

Strong report:

- 3-7 jobs, each with a real link.
- Most jobs match level, stack, location/work mode, and salary.
- Salary is included when public.
- Concerns are concrete, not generic.
- Best next action is specific.
- **Freshness: Most postings are < 60 days old.**
- **Salary clarity: At least 60% of jobs have public salary information.**

Weak report:

- Stale jobs, duplicate jobs, fake-looking links, or unrelated stacks.
- Jobs already listed in `docs/job-seen-jobs.md` appearing again as top matches without a meaningful update.
- Too many senior-only, junior-only, or onsite-only roles.
- No salary information across all results.
- Job links point to unrelated pages.
- Match scores are too high despite clear gaps.
- **Multiple stale (>90 days) or low-salary (<80% target) jobs.**
- **Over-reliance on single source or aggregator.**

## Heartbeat Output Format

Post to Discord DM:

1. `Job-search heartbeat: OK` or `Needs attention`.
2. What changed or improved.
3. What looked weak in the latest run.
4. One concrete next improvement.
5. Whether any file was updated.

## Recent Analysis (2026-05-21)

**Strengths:**
- Good variety of sources (LinkedIn, ITviec, TopCV, GitHub)
- Clear 0-100 scoring methodology
- Strong stack match for Python/Django/FastAPI + React
- Mix of onsite and remote options
- Well-structured reports with concrete concerns

**Quality Issues Identified:**
- **Stale job risk**: StudentJob.vn listing may be old (1+ year posting)
- **Missing salary**: Trobz position lacks salary information
- **Salary mismatch**: RENDA salary slightly below target ($1,000-$1,400 vs $1,200-$1,500)
- **Experience gap**: GitHub role requires 5+ years vs candidate's 4 years
- **Remote bias**: 3/5 jobs are onsite-only, limiting remote options

**Implemented Improvements:**
- Added remote preference weighting in search tactics
- Added 80% salary threshold filter
- Added 90-day freshness check requirement
- Enhanced concern reporting with specific gaps
