# AI + Data Engineer Portfolio

Static portfolio for [Mahakanth Sai Reddy Lakkireddy](https://github.com/lakkireddymahakanth-eng), built with Astro and deployed to GitHub Pages. Project case studies are Markdown content entries, so a new project can be added without editing page components.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Check and build

```bash
npm run check
npm run build
npm run test
npm run preview
```

The production site is written to `dist/`. `npm run check` runs Astro diagnostics and TypeScript checks.

## Add a project

Add a Markdown file under `src/content/projects/` with the fields in `src/content.config.ts`, and add its cover image under `public/images/projects/`. The project pages and cards are generated from the collection.

## Automatic GitHub project sync

The portfolio includes the new `ask-the-data-agent` and `dsa-lakehouse-pipeline` repositories. GitHub Actions checks your public repositories daily and on each push to this site repository. It creates or refreshes entries for repositories created since the sync baseline when their README changes, commits the generated Markdown, then builds and deploys the site in the same workflow. Curated project pages are left alone.

For local use, make sure Ollama is running and has `qwen2.5:latest` installed, then run:

```bash
npm run sync:projects
```

To use Gemini locally instead, copy `.env.example` to `.env` in the project root (next to `package.json`) and put your key on the `GEMINI_API_KEY=` line. The sync script loads that ignored local file automatically. Do not commit `.env` or share its contents.

On GitHub Actions, add a `GEMINI_API_KEY` repository Actions secret from Google AI Studio to generate the project drafts with Gemini's free tier. The free tier has limited model access and may use submitted content to improve Google products; only public repository README text is sent. If no key is configured or AI is unavailable, the sync still creates a conservative draft from README text. GitHub Actions is the scheduled automation backend, so this does not require a separate always-on web server. The workflow needs `contents: write` and GitHub Pages configured to deploy with Actions.

## Personalize the profile

Update `src/config/site.ts` with the owner email, CV path, portrait path, and editable home/About copy. The LinkedIn profile and public bio details are already configured. The contact address and button use a `mailto:` link. Put a portrait in `public/images/` and set `portrait` to its site path; the current SVG is an abstract placeholder, not a photo.

## Deployment

The workflow in `.github/workflows/deploy.yml` builds on pushes to `main` and on a nightly schedule, then deploys `dist/` to GitHub Pages. Enable GitHub Pages with **GitHub Actions** as the source in repository settings.

## Content notes

The About page uses details from the public LinkedIn profile. MediRAG metrics are attributed to the profile’s posts and are labeled as self-reported. Other project results that were not provided are marked TODO rather than guessed. Add the portrait and CV path when available.

## Portfolio planning documents

| Doc | What's in it |
|---|---|
| [docs/01-github-audit.md](docs/01-github-audit.md) | Review of public repos and skill coverage |
| [docs/02-missing-projects.md](docs/02-missing-projects.md) | Proposed future projects and architectures |
| [docs/03-portfolio-architecture.md](docs/03-portfolio-architecture.md) | Original website architecture plan |
| [docs/04-build-guidelines.md](docs/04-build-guidelines.md) | Content and implementation guidelines |
| [docs/05-deploy-free.md](docs/05-deploy-free.md) | Hosting and project demo notes |
| [docs/06-project-readme-template.md](docs/06-project-readme-template.md) | Project README template |

The site implements the portfolio portion of this workspace. The separate `repo-fixes/` scripts and future-project plans are not part of the website build.
