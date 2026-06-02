# Product Spec

**Owner:** Nguyen Nguyen Vi  
**Purpose:** Personal portfolio for hiring managers, engineering leads, and startup founders.

## What it is

A CV/portfolio site rendered in **five distinct visual styles** the visitor can switch between. Same real facts on every page, completely different design.

## Five styles

| Style | Route | Feel |
|---|---|---|
| Brutalist | `/` | Ink borders, doodle panel, hard shadows |
| Glass | `/glass` | Frosted panels, vivid gradient, bento grid |
| Clean | `/clean` | Dark minimal, Linear-inspired, centered |
| Futuristic | `/futuristic` | Neon HUD, monospace, space grid |
| Vintage | `/vintage` | Serif, aged paper, editorial masthead |

## Sections (every page)

Hero → Metrics → Experience → Strengths → Skills → Education / contact

## Constraints

- Static export only — no server, no API routes, no auth
- No invented CV facts — edit `app/data.ts` only
- Mobile readable on all five styles
