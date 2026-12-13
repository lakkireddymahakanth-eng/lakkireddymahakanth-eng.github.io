# 04 — Build Guidelines

Rules for building the portfolio site (and for any AI coding assistant helping you build it).

## 1. Positioning (decide before writing code)

- **Headline:** *"AI Engineer & Data Engineer — I build the pipelines that feed LLM systems, and the LLM systems that use them."*
- **Three proof points under the hero.** Use numbers and update them as projects finish:
  - "Multi-agent supplier-risk platform over 10,000 suppliers (hackathon)"
  - "RL coding agent with sandboxed, hidden-test reward"
  - "Daily lakehouse pipeline over EU DSA moderation data" *(after P1)*
- **Featured order:** bridge project (P4) → Railwise → P1 lakehouse → autodev. Lead with whatever has a live demo.

## 2. Content rules

1. **Each case study answers, in this order:** Problem → Architecture (diagram) → *My role* → Key decisions → Results (numbers) → What I'd do next → Links.
2. **Be explicit about team work.** Railwise had 2 contributors, so write "I built X, Y; teammate built Z". Interviewers will ask.
3. **No unproven claims.** If autodev has no trained-model results yet, say "evaluation in progress", the same as its README does. Never inflate metrics.
4. **Coursework** (function mapping, statistics) goes in one "Academic work" section on `/about`, not in the main grid.
5. **Every project card has a picture**: a screenshot, a GIF or the architecture SVG. Text-only cards get skipped.
6. Keep summaries ≤ 160 characters, active voice, and start with a verb ("Built…", "Designed…").
7. **Skills matrix** shows evidence, not logos. Each skill links to the project that proves it:

   | Skill | Proven in |
   |---|---|
   | RAG, hybrid retrieval, evals | Patient RAG (P5) |
   | Agents, tool use, guardrails | Railwise, Text-to-SQL agent |
   | Fine-tuning (QLoRA) | P3 |
   | Orchestration, dbt, DQ | P1 lakehouse |
   | Streaming | P2 |
   | MLOps | P6 fraud service |

## 3. Code rules

- TypeScript strict mode. All personal info lives in `src/config/site.ts` and is never hard-coded in components.
- Projects are content: adding one must only require a new `.md` file plus images.
- Components stay small and presentational. No client-side JS unless needed (`client:visible` for the project filter only).
- Tailwind only, with no custom CSS files except `global.css` for fonts/tokens. Dark mode via `class` strategy.
- Images live in `public/images/projects/<slug>/` or go through `astro:assets`. Compress before committing (≤ 300 KB each).
- The GitHub stats fetch must **not fail the build** if the API is rate-limited. Fall back to the last committed `github.json` or empty values. In Actions, use `GITHUB_TOKEN` to avoid rate limits.
- Run `npm run check` (astro check + type check) and `npm run build` before every push. CI enforces both.
- Never commit `.env`. Phase-2 API keys live only in Cloudflare Worker secrets.

## 4. Build steps

```bash
# 1. scaffold (Node 20+)
npm create astro@latest portfolio -- --template minimal --typescript strict
cd portfolio
npx astro add tailwind sitemap mdx

# 2. create the content schema  -> src/content/config.ts (see 03-portfolio-architecture.md)
# 3. create src/config/site.ts   -> name, title, email, github, linkedin, cv path
# 4. build components: Hero, ProjectCard, SkillMatrix, CaseStudy layout
# 5. write projects: one .md per project in src/content/projects/
# 6. add scripts/fetch-github-stats.mjs and "prebuild": "node scripts/fetch-github-stats.mjs"
# 7. local preview
npm run dev          # http://localhost:4321
npm run build && npm run preview
```

### Example project file: `src/content/projects/railwise.md`

```markdown
---
title: "Railwise — Supplier Risk Multi-Agent Platform"
summary: "Built specialist LLM agents with guardrails and CI evals to score 10,000 rail suppliers for procurement risk."
track: ["ai", "fullstack"]
stack: ["Python", "FastAPI", "Next.js", "TypeScript", "Postgres", "Drizzle", "n8n"]
repo: "https://github.com/lakkireddymahakanth-eng/nebius_hackathon_Siemens_energy"
cover: "/images/projects/railwise/cover.png"
metrics:
  - { label: "Suppliers", value: "10,000" }
  - { label: "Agents", value: "<fill in>" }
role: "Team of 2. I built the backend agents and evals"   # edit to be accurate
featured: true
order: 2
date: 2026-11-13
---

## Problem
...
## Architecture
![Architecture](/images/projects/railwise/architecture.svg)
## Key decisions
...
## Results
...
```

## 5. Timeline (fits around building the projects)

| Week | Site | Projects |
|---|---|---|
| 1 | Clean up GitHub ([01](01-github-audit.md) §3), profile README | — |
| 2 | Scaffold, home + project pages, deploy v1 with 5 existing projects | Start P1 |
| 3–4 | Case-study write-ups, CV page, Lighthouse ≥ 95 | Finish P1 |
| 5–6 | Add P1 + P4 pages, featured reorder | P4, P5 |
| 7–8 | Optional blog post + phase-2 AI widget | P6 or P3 |

Ship v1 in week 2 with existing work. A live, imperfect site beats a perfect one that isn't deployed.

## 6. Pre-launch checklist

- [ ] Hero states both roles and links to CV + GitHub + LinkedIn
- [ ] Each featured project has a demo/video, a diagram and ≥ 2 metrics
- [ ] All repo links resolve (CI link checker)
- [ ] Lighthouse ≥ 95 on mobile
- [ ] OG image shows correctly (test by pasting the URL into LinkedIn's Post Inspector)
- [ ] No phone number, home address or private email exposed
- [ ] GitHub profile bio + website field point to the site
- [ ] Spelling checked, and no "Lorem ipsum" or `<fill in>` left
