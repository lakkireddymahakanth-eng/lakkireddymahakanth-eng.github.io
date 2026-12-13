# 05 — Free Deployment Guide

Free-tier limits change. Check each provider's pricing page before relying on a limit. Everything below needs no credit card unless noted.

## A. Portfolio site → GitHub Pages (recommended)

1. Create a **public** repo named exactly `lakkireddymahakanth-eng.github.io`. It will be served at `https://lakkireddymahakanth-eng.github.io/`.
2. Set the site URL in `astro.config.mjs`:

   ```js
   import { defineConfig } from "astro/config";
   import tailwind from "@astrojs/tailwind";
   import sitemap from "@astrojs/sitemap";
   import mdx from "@astrojs/mdx";

   export default defineConfig({
     site: "https://lakkireddymahakanth-eng.github.io",
     integrations: [tailwind(), sitemap(), mdx()],
   });
   ```
   (If you use a project repo like `/portfolio` instead, also set `base: "/portfolio"`.)
3. Repo → **Settings → Pages → Source: GitHub Actions**.
4. Add `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy portfolio
   on:
     push: { branches: [main] }
     schedule: [{ cron: "0 3 * * *" }]   # nightly rebuild refreshes GitHub stats
     workflow_dispatch:

   permissions:
     contents: read
     pages: write
     id-token: write

   concurrency: { group: pages, cancel-in-progress: true }

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with: { node-version: 20, cache: npm }
         - run: npm ci
         - run: npm run check
         - run: npm run build
           env:
             GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}   # avoids API rate limits in fetch-github-stats
         - uses: actions/upload-pages-artifact@v3
           with: { path: dist }

     deploy:
       needs: build
       runs-on: ubuntu-latest
       environment: { name: github-pages, url: "${{ steps.d.outputs.page_url }}" }
       steps:
         - id: d
           uses: actions/deploy-pages@v4
   ```
5. Push to `main`. The site is live in about 1 minute. Check the **Actions** tab if it isn't.

**Alternative:** Cloudflare Pages (connect the GitHub repo, build command `npm run build`, output `dist`). It has generous free bandwidth, preview URLs per PR, and works best if you plan the phase-2 Worker. Vercel Hobby also works but is for non-commercial use only.

### Custom domain (optional, ~€10/yr, the only cost)

Buy a `.dev`/`.com`. In Pages settings, add the domain. At the DNS provider, add a `CNAME www → lakkireddymahakanth-eng.github.io` plus the GitHub Pages `A` records for the apex domain, then tick **Enforce HTTPS**. Skip this until everything else is done, because `*.github.io` is perfectly fine.

## B. Project demos (where each one runs free)

| Project | Host | Notes |
|---|---|---|
| P4 Text-to-SQL agent, P5 RAG demo | **Hugging Face Spaces** (Gradio/Streamlit/Docker, free CPU) | Sleeps after inactivity, and the first load takes ~30 s, so say so on the card. Secrets go in Space settings. |
| P6 FastAPI fraud service | HF Spaces (Docker SDK) or **Render** free web service | Render free instances spin down when idle. |
| Streamlit dashboards | **Streamlit Community Cloud** | Deploys directly from a public GitHub repo. |
| P1 pipeline runs | **GitHub Actions** cron | Free minutes for public repos. Keep each run < 30 min. |
| P1 object storage | **Cloudflare R2** free tier | S3-compatible with no egress fees. Needs a Cloudflare account (card may be requested). |
| P1 warehouse | **MotherDuck** free tier, or DuckDB file committed/released | BigQuery sandbox is another no-card option. |
| P1 dashboard | **Evidence.dev** static build → GitHub Pages | Same deploy workflow as the portfolio. |
| Postgres if needed | **Neon** or **Supabase** free tier | Free projects may pause after inactivity. |
| P3 training | **Kaggle** notebooks (weekly free GPU quota), Colab free | Push adapters to HF Hub. |
| P3 model hosting | **Hugging Face Hub** | Free public model repos. |
| LLM calls | Free tiers from Groq / Google Gemini / HF Inference | Rate-limited, so cache responses and add retries. Never put keys in front-end code. |
| Tracing | Arize Phoenix (local, OSS) or Langfuse cloud free tier | Screenshots go into the case study. |
| P2 streaming | Local `docker compose` | Publish a recorded demo. Free managed Kafka tiers are too limited to rely on. |
| Phase-2 site widget | **Cloudflare Workers** free tier | Add rate limiting and a hard monthly cap. |

**Avoid for "free":** Heroku (no free tier), Fly.io and Railway (trial or credit-based now), and AWS/GCP/Azure always-on VMs (free tiers expire and can bill you). If you want to show cloud skills, use Terraform to provision free resources (R2, BigQuery dataset) and include `terraform plan` output in the README.

## C. Secrets & safety

- Keep keys in GitHub Actions secrets, HF Space secrets or Cloudflare Worker secrets only. Never commit them to the repo.
- Add a hard spending cap or use providers with no card on file.
- Rate-limit any public LLM endpoint, because bots will find it.
- Public demos must never contain real personal or medical data. Use synthetic patients only in the RAG demo.

## D. After deploy

1. Add the site URL to: GitHub profile *website* field, profile README, LinkedIn *Featured* + contact info, and CV header.
2. Submit `sitemap-index.xml` to Google Search Console (free).
3. Add a "Live demo" badge to each repo README that links to its Space/site.
4. Every nightly build re-checks links, so fix any it reports.
