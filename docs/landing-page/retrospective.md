# Landing Page Retrospective

## What Happened

The first landing-page pass produced a local Next.js preview instead of a real Figma file because Figma MCP is not connected yet.

## Agent Work Summary

- PM Agent: Converted the CV goal into a product spec for a personal landing page.
- Figma Agent: Created the doodle/brutalist design brief, section plan, tokens, and handoff notes.
- Architect Agent: Chose Next.js static export so the page can later deploy to GitHub Pages.
- Developer Agent: Built the localhost preview under `apps/personal-landing`.
- Reviewer Agent: Verified the production build and local HTTP response.
- Orchestrator Agent: Deleted the heartbeat after it created too many background sessions and recorded this process feedback.

## User Feedback

- The doodle/brutalist style direction is good.
- Text was too large and too bold across the page.
- Typography needs clearer priority: only the most important text should be big and bold.
- Wording should be simpler.
- Add the HCMUT university logo.
- Improve with animation later, after the static content and hierarchy feel right.

## Improvements Made

- Installed `web-typography` skill for typography hierarchy guidance.
- Reduced heading and body scale.
- Made body, card, and bullet text less bold.
- Added secondary section notes for scanability.
- Simplified hero, experience, and education wording.
- Added HCMUT logo asset to the education section.
- Deleted the hourly design heartbeat because background automations create sessions by design.

## Process Improvements

- Do not create recurring or hourly automations unless the user explicitly wants background sessions.
- If a reminder is needed, prefer asking the user first or creating a paused automation.
- At the end of larger work, include a team-style summary: who did what, what changed, risks, and what to improve next.
- Keep a retrospective file for project-level work so later agents can learn from user feedback.

## Next Design Ideas

- Add small hand-drawn hover animations to cards and CTA buttons.
- Animate doodle arrows in the hero after layout approval.
- Add a CV download button if the public CV file is approved.
- Add a project section with screenshots or diagrams for Glacis, Bosch internal tools, and Odoo integrations.
