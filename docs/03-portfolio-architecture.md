# 03 — Portfolio Website Architecture

## Goals

1. A recruiter understands "AI Engineer + Data Engineer" in **under 10 seconds**.
2. Every project has a case-study page with architecture, results and live links.
3. It costs **€0/month** and loads fast (Lighthouse ≥ 95). There is no server to babysit.
4. The site itself demonstrates skill: build-time data pipelines and an optional AI feature.

## Tech choices

| Concern | Choice | Why |
|---|---|---|
| Framework | **Astro** (static output) | Ships zero JS by default, Markdown/MDX content collections with typed frontmatter, great Lighthouse scores |
| Styling | Tailwind CSS | Fast to build, consistent spacing/colour tokens |
| Content | Markdown/MDX in `src/content/` | Projects are data. Adding a project means adding one file, no code change |
| Diagrams | Mermaid (rendered at build) or exported SVGs | Same diagrams as the repo READMEs |
| Build-time data | GitHub REST API (stars, last commit, languages) fetched during build | Site stays static. Data refreshes on the nightly rebuild |
| Hosting | **GitHub Pages** (primary) or Cloudflare Pages | Free, custom domain, HTTPS |
| CI/CD | GitHub Actions: build on push + nightly cron | Free for public repos |
| Analytics | Cloudflare Web Analytics or GoatCounter | Free, cookieless, so no cookie banner is needed |
| Contact | `mailto:` + LinkedIn, or Formspree free tier | No backend |
| Optional AI feature | "Ask about my work" widget on a Cloudflare Worker | Shows AI engineering on the site itself (phase 2) |

Rejected options: Next.js (more than a static portfolio needs; you already show Next.js in Railwise), a WordPress or Wix template (proves nothing), and a React SPA (worse SEO and performance).

## System diagram

```mermaid
flowchart TB
  subgraph Repo["GitHub repo: <username>.github.io"]
    MD[src/content/projects/*.md<br/>typed frontmatter]
    CMP[Astro components + layouts]
    CFG[src/config/site.ts<br/>name, links, roles]
  end

  subgraph CI["GitHub Actions"]
    TRIG{{push to main<br/>OR nightly cron}}
    FETCH[fetch-github-stats.mjs<br/>GitHub API → src/data/github.json]
    BUILD[astro build → dist/]
    CHECK[Lighthouse CI + link checker]
    DEPLOY[actions/deploy-pages]
  end

  subgraph Edge["Free hosting"]
    GHP[GitHub Pages CDN<br/>https://username.github.io<br/>or custom domain]
  end

  subgraph Optional["Phase 2 (optional)"]
    W[Cloudflare Worker /api/ask]
    EMB[(embeddings.json<br/>built from project MD at build time)]
    LLM[Free-tier LLM API]
  end

  TRIG --> FETCH --> BUILD --> CHECK --> DEPLOY --> GHP
  MD & CMP & CFG --> BUILD
  BUILD -.emits.-> EMB
  GHP -.fetch.-> W --> EMB
  W --> LLM
  V[Visitor] --> GHP
```

## Site map

```
/                    Hero (role + 1-line pitch + CTA) · 3 featured projects · skills matrix · contact
/projects            Filterable grid: [AI Engineering] [Data Engineering] [ML] [Full-stack]
/projects/<slug>     Case study: problem → architecture → my role → results → trade-offs → links
/about               Short bio, education (IU), timeline, CV download
/blog  (optional)    Write-ups, e.g. "What reward hacking looked like in my RL coding agent"
/cv.pdf              Static PDF in /public
```

## Repo structure

```
portfolio/
├─ .github/workflows/deploy.yml
├─ astro.config.mjs
├─ tailwind.config.mjs
├─ package.json
├─ public/
│  ├─ cv.pdf
│  ├─ og-image.png              # social-share preview 1200×630
│  └─ images/projects/<slug>/   # screenshots, GIFs, diagram SVGs
├─ scripts/
│  ├─ fetch-github-stats.mjs    # build-time GitHub API pull
│  └─ build-embeddings.mjs      # phase 2 only
└─ src/
   ├─ config/site.ts            # single source of truth for personal info
   ├─ content/
   │  ├─ config.ts              # zod schema for collections
   │  ├─ projects/*.md
   │  └─ blog/*.md
   ├─ data/github.json          # generated at build, git-ignored
   ├─ components/  Hero, ProjectCard, SkillMatrix, ArchitectureDiagram, Tag, Footer
   ├─ layouts/     Base.astro, CaseStudy.astro
   └─ pages/       index.astro, about.astro, projects/index.astro, projects/[slug].astro
```

## Content model (`src/content/config.ts`)

```ts
import { defineCollection, z } from "astro:content";

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),            // card + meta description
    track: z.array(z.enum(["ai", "data", "ml", "fullstack", "responsible-ai"])),
    stack: z.array(z.string()),
    repo: z.string().url(),
    demo: z.string().url().optional(),
    video: z.string().url().optional(),
    cover: z.string(),                        // /images/projects/<slug>/cover.png
    metrics: z.array(z.object({ label: z.string(), value: z.string() })).max(4),
    role: z.string().default("Solo"),         // be explicit for team/hackathon projects
    featured: z.boolean().default(false),
    order: z.number().default(100),
    date: z.coerce.date(),
  }),
});

export const collections = { projects };
```

The `metrics` field is mandatory on purpose. A card without numbers (latency, accuracy, rows/day, cost) is weak.

## Optional phase 2: "Ask about my work"

- At build time, chunk all project Markdown, embed it with a small model, and write `embeddings.json` (a few hundred KB).
- A Cloudflare Worker (free tier) does cosine search over that JSON, sends the top 3 chunks to a free-tier LLM, and streams the answer with links to the case-study pages.
- Guardrails: answer only from your content, rate-limit per IP, and set a hard monthly token cap. Never expose the API key to the browser.
- This is a small, honest RAG demo that recruiters can actually use. Only build it after the core site and P1/P4 are done.

## Non-functional requirements

| Requirement | Target |
|---|---|
| Lighthouse (Perf/A11y/BP/SEO) | ≥ 95 each, enforced in CI |
| First load JS on home page | < 50 KB |
| Images | `astro:assets`, WebP/AVIF, explicit width/height |
| Accessibility | Semantic HTML, alt text, keyboard-navigable, contrast AA |
| SEO | `<title>`/meta per page, OG image, `sitemap.xml` (`@astrojs/sitemap`), canonical URLs |
| Privacy | No cookies, and no personal phone/address on the site |
