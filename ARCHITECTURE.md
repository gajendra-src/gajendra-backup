# Architecture — Landmark Worldwide Consolidation

This document explains how the prototype works and how it scales to replace all 24 Landmark Worldwide regional sites. Designed to be read alongside the demo.

---

## The current estate

Landmark Worldwide today operates **24 regional websites across 5 CMS platforms**:

```
┌─────────────────────────────────────────────────────────────────┐
│  Current estate — 24 sites, 5 CMSes, no unified pipeline        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Kentico Xperience  ── US, UK, AU, CA-EN, NZ, IN, SG     7 sites│
│  Sitecore           ── CA-FR, FR, DE, DK, JP, MX, TH, ZA 8 sites│
│  WordPress+Elementor── BR, HK, KE, TR, plus es-US        5 sites│
│  WordPress (plain)  ── elforolandmark.com                1 site │
│  IMWeb              ── KR                                1 site │
│  ❓ SSL broken      ── IT, NL, SE                        3 sites│
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

  Five editorial workflows    Five vendor relationships
  Five training curves        Five licence renewal cycles
  Inconsistent visitor UX     No shared component library
  Fragmented A/B capability   No unified analytics
```

---

## The proposed architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        VISITOR'S BROWSER                             │
│                  (any region, any language)                          │
└───────────────────────────────┬─────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│   EDGE / CDN LAYER  ────  Vercel Edge  /  Cloudflare Pages           │
│   • Locale detection from Accept-Language                            │
│   • A/B variant assignment (sticky per visitor)                      │
│   • Geo-region routing                                               │
│   • Static asset caching                                             │
└───────────────────────────────┬─────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│   FRONTEND  ────  Next.js 15  (App Router)                           │
│   • One codebase serves all 24 locales                               │
│   • ISR (Incremental Static Regen): static-fast, content-fresh       │
│   • Component library = the editorial block catalogue                │
│   • Renders blocks dispatched from the CMS dynamic zone              │
└───────────────────────────────┬─────────────────────────────────────┘
                                │ REST/GraphQL  (locale-aware)
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│   CONTENT  ────  Strapi v5  (single instance)                        │
│   • All 24 locales in one admin                                      │
│   • Structured content types: Page, Program, Coach, Testimonial...   │
│   • Editorial block library: Hero, Pillars, ProgramGrid, Carousel... │
│   • Author EN → auto-translate → human review per locale workflow    │
│   • Native i18n with configurable fallback chains                    │
│   • Per-locale draft / publish, scoped reviewer roles                │
└─────────────┬───────────────────────────────────────┬───────────────┘
              │                                         │
              ▼                                         ▼
┌──────────────────────────┐         ┌─────────────────────────────────┐
│  EXTERNAL: EC SYSTEM     │         │  EXPERIMENTATION                 │
│  (scheduling/enrollment) │         │  GrowthBook  (open source)       │
│                          │         │  • A/B experiments               │
│  Strapi stores program   │         │  • Feature flags                 │
│  metadata; live schedule │         │  • Per-locale variants           │
│  data fetched at render  │         │  • Swappable with LaunchDarkly/  │
│  via API.                │         │    Statsig — CMS doesn't care    │
└──────────────────────────┘         └─────────────────────────────────┘
```

---

## Why each layer

### Strapi v5 — single CMS instance

| Requirement | How Strapi addresses it |
|---|---|
| **24 sites → 1 system** | Single instance, 24 locales as i18n variants |
| **Brand consistency** | Editors compose from a 16-block catalogue. No freeform HTML. |
| **Translation as a workflow** | Native i18n plugin + per-entry locale variants + machine translation (DeepL / OpenAI / Google) wired into the admin. Author EN, auto-translate to all locales as drafts, translation team reviews and publishes. Mirrors how Landmark already operates. |
| **No vendor lock-in** | MIT licensed. Self-hostable. Postgres for production. |
| **Flexible RBAC** | Roles can be scoped by locale, by content type, or both. Default set: Global Editor (EN authoring), Translation Reviewer (one or more locales), Legal Reviewer (regional, legal-only). Regional Editor role is available as an optional add-on for countries that justify a dedicated editorial seat. |
| **Future integrations** | API-first. REST + GraphQL out of the box. |

### Next.js 15 — the frontend

| Requirement | How Next.js addresses it |
|---|---|
| **Fast page loads in every region** | ISR — pages serve from edge as static, regenerate on a schedule |
| **Locale routing** | `[locale]` segment + middleware (`proxy.ts`) for detection |
| **Localized SEO** | Per-locale URLs, per-locale `meta` tags, structured data |
| **Shared codebase, regional content** | One frontend codebase. Locale variants come from the CMS. |

### GrowthBook — the experimentation layer

| Requirement | How GrowthBook addresses it |
|---|---|
| **A/B testing without CMS lock-in** | Completely separate service. Composable. |
| **Per-locale experiment variants** | Variants defined per locale. No monolingual trap. |
| **Real-time variant flipping** | SDK serves variants based on user attributes at render time |
| **Cost / open source** | Self-hosted, MIT licensed. Swap for LaunchDarkly later if needed. |

---

## How the demo's 5 locales scale to 24

The architecture is **locale-agnostic** — adding a locale is a 3-step operation:

1. Add the locale code in Strapi's i18n settings (one click in admin)
2. Add the locale to the frontend's `LOCALES` array in `web/lib/locales.ts`
3. Trigger auto-translation from the EN source; translation team reviews and publishes per locale (the existing Landmark workflow — no new editorial team required for most markets)

No CMS deployment per region. No new vendor relationship per region. No new codebase per region.

---

## How content flows on a single page load

```
1. Visitor hits  →  https://landmarkworldwide.com/programs/the-landmark-forum
2. Edge        →  Detects locale from Accept-Language → routes to /en/programs/the-landmark-forum
3. Next.js     →  Looks up cached static version (ISR). If stale, regenerates.
4. Server      →  Calls Strapi API: GET /api/programs?filters[slug]=the-landmark-forum&locale=en
5. Strapi      →  Returns the en variant of the Program entry with all components + media
6. Next.js     →  Renders Hero, Outcomes, Sidebar, Coach Grid blocks → HTML
7. Edge        →  Serves HTML to visitor (typically <100ms TTFB)
8. Browser     →  Hydrates client components (LanguageSwitcher, A/B variant)
9. GrowthBook  →  SDK reads variant assignment, applies hero headline variant if active
```

ISR means step 3 hits the cache for repeat visitors. Step 4-6 only run on the first request per ISR window (default 60s in our demo). The result is: **static-site speed, database-fresh content**.

---

## Migration story — how we get there from here

| Phase | Sites | Source CMS | Why this order | Duration |
|---|---|---|---|---|
| **1** | 6 | WP + IMWeb | Lowest complexity. Validates the model against real Landmark content before committing to harder migrations. | Need to estimate |
| **2** | 7 | Kentico | Structured content export via Kentico REST Delivery API. Includes the primary US and UK flagships. | Need to estimate |
| **3** | 8 | Sitecore | Highest complexity — replaces CDP / EXM / personalisation with Segment + GrowthBook + dedicated ESP. Long parallel-run per locale. | Need to estimate |
| **4** | 3 | (TLS broken) | Net-new builds once TLS is resolved. | Need to estimate |

**Every phase ends with a parallel-run window per locale** — the new Strapi-powered site runs alongside the existing CMS, content is validated, the translation team is trained on the review workflow, and where a market wants a dedicated regional editor that role is provisioned. Then DNS is cut over. **No big-bang cutover. Each region ships independently.**

---

## Risk register (from the feasibility doc, recapped)

| Risk | Severity | Mitigation in this architecture |
|---|---|---|
| Sitecore feature parity (CDP, EXM, personalisation) | High | Replace with Segment (CDP) + GrowthBook (experiments) + dedicated ESP. Each is individually simpler, collectively cheaper. |
| SEO continuity across 20+ domains | High | Preserve URL structures per region. 301 redirects per locale. Per-region Search Console monitoring throughout cutover. |
| Editor experience regression | Medium | Block catalogue is shipped with editor training. Per-region pilot before cutover. |
| Content volume underestimation | Medium | Full content audit per site is the first deliverable of each phase, *before* sprint planning commits. |
| Legal / compliance content accuracy | Medium | `legal-content` collection has strict per-locale entries with `legal_owner` field. UAT sign-off per locale is a go-live gate. |

---

## The economic story (talking points for execs)

**Today's cost structure (estimated, indicative):**
- Kentico licences × 7 sites
- Sitecore licences × 8 sites
- WordPress hosting × 5 sites + Elementor Pro × 5
- IMWeb subscription × 1
- Five different editorial / publishing workflows, one per CMS
- A translation team that swaps between platforms depending on which site is being updated
- Per-CMS specialist contractors when things break

**Future cost structure:**
- Strapi: $0 licence (MIT). Hosting on a single Postgres + Docker instance.
- Next.js: $0 licence (MIT). Hosting on Vercel or Cloudflare Pages.
- GrowthBook: $0 licence (open source) if self-hosted.
- Global editorial team and the existing translation team trained on one tool, one review workflow.
- One engineering team supporting one stack.
- Machine translation costs are a small line item (≪ a single CMS licence) and are offset by the time the translation team saves vs starting from scratch.

**The migration is the investment. The architecture is the saving.**
