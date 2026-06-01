# Landmark Worldwide — Consolidation Demo

Working prototype of the consolidated Landmark Worldwide regional CMS platform: a single Strapi v5 backend serving all locales, with a Next.js 16 frontend, and GrowthBook for live A/B experimentation.

This demo replaces what is today 24 separate websites across 5 different CMSes (Kentico, Sitecore, WordPress, WordPress+Elementor, IMWeb) with one composable stack.

## 🌐 Hosted demo (Railway)

| URL | Purpose | Credentials |
|---|---|---|
| https://web-production-c1fe3.up.railway.app | **The website** — auto-detects browser locale | — |
| https://cms-production-040e.up.railway.app/admin | **Strapi admin** | `visvendra@noitechnologies.com` / `Landmark3966!` |

The site is publicly accessible — share these URLs with Landmark stakeholders.

## Local quick start (development)

See [DEMO_SCRIPT.md](DEMO_SCRIPT.md) for the full step-by-step.

```bash
# 1. Start the experimentation platform (GrowthBook + MongoDB)
docker compose up -d

# 2. Start the CMS backend (Strapi v5, all 5 locales)
cd cms && npm run develop
# → Admin: http://localhost:1337/admin
# → API:   http://localhost:1337/api

# 3. Start the website (Next.js 15, all 5 locales)
cd web && pnpm dev
# → http://localhost:3000
```

## What's in this repo

```
landmark/
├── content-model/         # Design docs + Strapi schema sources (the architecture artifacts)
├── cms/                   # Strapi v5 backend — one instance, all locales, all content
├── web/                   # Next.js 15 frontend — App Router, ISR, all locales
├── docker-compose.yml     # GrowthBook (A/B testing) + MongoDB
├── ARCHITECTURE.md        # The architecture story — diagrams and talking points
├── DEMO_SCRIPT.md         # Tonight's demo flow, step by step
├── EDITOR_WALKTHROUGH.md  # Author → auto-translate → review workflow and the role set
└── README.md              # This file
```

## What the demo proves

- **24 sites → 1 system.** A single Strapi instance serves all 5 demo locales (US, UK, Germany, Brazil, Japan) — and scales to all 24 Landmark regional sites the same way.
- **First-class localisation with the workflow Landmark already runs.** Global editor authors EN. The platform auto-translates to all locales as drafts (DeepL / OpenAI / Google). Translation team reviews and publishes per locale. Regional editor roles are optional, added per country where justified. One admin UI, instant ISR-cached locale switching.
- **A/B testing without CMS lock-in.** GrowthBook runs as a separate, composable layer. Experiments flip on the page in real time without redeploying code.
- **Editor-safe composition.** Contributors compose pages from a defined block library — never freeform HTML. Brand consistency at scale, by construction.
- **No vendor lock-in.** Strapi is MIT-licensed. Self-hostable. Every component (GrowthBook, Next.js, Postgres) is open source. Migrate off any layer independently.
