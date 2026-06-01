# Implementation Plan — landmarkworldwide.com + landmarkworldwide.de on Strapi v5

**Version:** 1.0
**Date:** 2026-05-29
**Status:** Draft for internal alignment with Landmark stakeholders
**Authors:** NOI Technologies (vendor)

This plan supersedes the demo-phase deliverables. It describes the real Phase‑1 migration of two live sites — **landmarkworldwide.com** (US English, currently on Kentico Xperience) and **landmarkworldwide.de** (Germany / `de-DE`, currently on Sitecore) — onto the consolidated Strapi v5 + Next.js stack already standing up at the prototype level.

Phase 1 has two goals: (1) ship **one consolidated site** at `landmarkworldwide.com` serving `en` (default, no path prefix) and `de-DE` (under `/de/...`) with full content parity to today — retiring `landmarkworldwide.de` to permanent 301s, and (2) prove the **single-domain localization spine** so the remaining 22 regional ccTLDs can fold in against a stable template, each becoming another locale path on the consolidated domain and another 301 source.

> See [`content-model/design.md`](content-model/design.md) for the formal content model and [`content-model/block-catalog.md`](content-model/block-catalog.md) for the editorial block library — both authored during the demo phase and now baseline for production.

---

## 0. Headline

- **Scope:** ~157 URLs from `.com` (paths preserved untouched on the consolidated domain) + ~30 URLs from `.de` (re-homed under `/de/...` and 301'd cross-domain from the retiring `landmarkworldwide.de`) → ~185 production pages on the new stack, modelled in 13 content types and 17 editorial blocks.
- **Two-CMS extraction:** Kentico Xperience (US) **and** Sitecore (DE) — different platforms despite shared brand. The extraction pipeline must support both.
- **Two transactional handoffs preserved:** scheduling/registration (Kentico `/ec/schedules` on .com, separate WordPress on `landmarkschedulesde.com` for DE) is **out of scope** for Phase 1 — Strapi+Next owns marketing, external systems stay external, integration is API-only.
- **DSGVO is a launch blocker, not a polish item.** .de today has no cookie banner. We ship Cookiebot or Usercentrics on day one, gated video embeds, lawful consent records for every form submission. Without this we cannot point traffic at the new .de.
- **Lead-capture consolidation is also part of Phase 1.** Today: ActiveCampaign for the .com Forum form, Kentico-native for Contact, custom for Personal Coaching, B2B form for corporate, zero forms on .de. Going forward: one Next.js API route → one CRM destination (HubSpot or ActiveCampaign — decision pending with Landmark) with per-locale consent text.
- **Estimated Phase-1 effort:** ~12–16 engineering weeks across two engineers + 0.5 PM + 0.5 designer + Landmark content reviewer time. Detailed phases in §10.
- **Critical dependency:** content owners on the Landmark side (one each for EN and DE) must be named before Phase 1.2 starts. Without named owners, content review cycles will block everything.

---

## 1. Scope

### 1.1 In scope (Phase 1)

| Surface | .com | .de |
|---|---|---|
| Marketing pages (homepage, program detail, editorial, legal) | All ~157 URLs | All ~30 URLs |
| Editorial blocks (hero, pillars, testimonials, etc.) | 17 blocks per [block-catalog.md](content-model/block-catalog.md) | Same blocks, German content |
| Lead capture forms (Forum info, Contact, B2B, Personal Coaching) | 4 distinct forms unified into one config-driven block | 1 contact form (greenfield — none exists today) |
| Localization (i18n) | `en` as default + fallback root | `de-DE` as the first non-English locale |
| URL preservation + 301s | `.com` paths preserved untouched (`en` is no-prefix default on consolidated domain) | Every `.de` URL 301'd cross-domain to `landmarkworldwide.com/de/<path>` |
| Cookie consent / DSGVO | Existing Alpine.js banner replaced by a TCF-compliant vendor (Cookiebot recommended) | **Greenfield — no banner exists today. Launch blocker.** |
| GTM + analytics tags | Container `GTM-N3B88X` re-implemented via Next.js script loader, consent-gated | Container `GTM-ND5N9X` same |
| SEO (sitemap, hreflang, metadata) | Per-page SEO component + auto-generated sitemap.xml + hreflang pairs | Same |
| Video embeds (Vimeo on both sites) | Re-implemented as block with consent gating | Same |

### 1.2 Out of scope (deferred to Phase 2+)

- **Booking / scheduling / payment flows.** `/ec/schedules` (Kentico Angular widget on .com) and `landmarkschedulesde.com` (WordPress on WP Engine, with no live booking visible publicly) stay as systems of record. Strapi/Next consumes their data via API only.
- **Account / portal flows.** `/login`, `landmarkconnect.com`, `landmark-online.com` (subscriber portal w/ events) — all stay external.
- **Wisdom Courses subsite** (`landmarkwisdomcourses.com`) — separate domain, separate migration.
- **Vanto Group** (`vantogroup.com`) — wholly-owned subsidiary B2B site, separate engagement.
- **The 22 other regional sites** (UK, AU, CA, NZ, IN, SG, FR, ZA, JP, TH, MX, BR, KE, HK, TR, US-Español, KR, IT, NL, SE, and the two CA variants). Their locales are pre-defined in [content-model/design.md §2.1](content-model/design.md) and absorb the same content model.

### 1.3 Non-goals

- **No re-design.** Visual brand and IA changes are not part of this migration. We ship a 1:1 visual translation of today's experience, *enriched* only where pages are currently broken (e.g. the .com `/contactusoffices` Angular hook, the .de footer's wrong-account social links, the .de stale 2019 copyright).
- **No SEO swing for swing's sake.** Slug language stays as today: English slugs on both .com and .de (this matches what's currently indexed; German vanity slugs are a future option).
- **No new programs / no editorial expansion.** Programs catalog stays as today plus a few small bug-fixes (faculty bios remain "not authored" rather than greenfield content authoring).

---

## 2. What the source sites actually look like

### 2.1 landmarkworldwide.com (Kentico Xperience)

- **~157 URLs** in `sitemap.xml`. Site is shallow (mostly 2 levels deep) and organized into 5 primary nav buckets: The Landmark Forum / Advanced Programs / Subscription / About Us / (utility).
- **Page types inventoried** (11 distinct): homepage, program detail (thin), program detail (rich — only Personal Coaching), program catalog/hub, sub-seminar/single course, editorial/explainer (Syllabus, How The Forum Works), lead-form/intro signup landing, testimonial gallery, news article, news index, research/case-study detail, resource hub, contact/utility, legal, subscription, registration widget.
- **Programs catalogued** (~13 SKUs): The Forum, Advanced Course, Self-Expression & Leadership Program (SELP), Wisdom Area (hub with 7 sub-programs), Communication Programs (combined: Access to Power + Power to Create + Team Management & Leadership), Personal Performance Coaching (the only "rich" lead-gen page), Landmark Training Academy (3 pathways: Leaders / Event Production / Communications), Evening Seminars (22 themes paginated), Master Class Series (21 classes paginated), Subscription ($39/mo), Forum for Reviewers, Family Division programs (orphan from main nav), Vanto Group / Corporate Consulting (links out).
- **Currently broken in production**: `/contactusoffices` shows the literal editor placeholder *"Double Click here to edit Contact Us Offices Page Angular Hook"*; `/privacypolicy`, `/ec/schedules`, `/schedules?prgID=N` all fail to load Angular bundles. Migration is a chance to retire these.
- **Lead capture stack** (today): ActiveCampaign for the Forum info-request form (action `https://landmarkworldwide.activehosted.com/proc.php`, reCAPTCHA v2 site key `6LefvIYpAAAAAOnPyLOQ1QVl14TDsZXBhGF43bMR`); Kentico Form Widget for `/contactus` (reCAPTCHA v3 action `ContactUs_submit`); custom for Personal Coaching (`#personalcoaching-form`); B2B Corporate form on homepage. **Four distinct lead sinks — consolidate to one in Phase 1.**
- **Video**: Vimeo + Rapt Media (`cdn1.raptmedia.com`).
- **Analytics**: GTM container `GTM-N3B88X` + Google Ads conversion tag `AW-1008933316` + reCAPTCHA v3 site key `6LeO7ZUUAAAAAHgbPHJPBqykTP6MplLYS1lbUppu`. No HubSpot, Marketo, Pardot, Segment, Hotjar visible in markup.
- **Cookie consent**: in-house Alpine.js banner, region-gated to `geolocation.isoCountryCode === 840` (US only). To be replaced.
- **Centers** (locations): **no working centers directory today.** The intended page is broken. Country selector dropdown (25 entries) is the only directory surface and it links out to other regional domains, not in-page anchors.

### 2.2 landmarkworldwide.de (Sitecore)

- **~30 URLs total.** Site is roughly **10× thinner** than .com.
- **URL pattern: English slugs, German content** (e.g. `/the-landmark-forum` with body text in German). No `/de/` prefix. Sitecore renders pages and Kentico-Angular bundles mount on top for client-side interactivity (search, etc.). `<body lang="de-DE">`. Build version `9.6.0.48701`.
- **Pages that exist on .de but not on .com**: none of consequence.
- **Pages that exist on .com but missing on .de**: tuition pages, subscription, newsroom (.com has 80+ articles vs .de has 7), auth/account, dedicated centers directory, working lead forms.
- **Programs on .de** (5): Das Landmark Forum, Der Fortgeschrittenenkurs (Advanced), SELP (German subtitle "Selbstdarstellung und Führungsstil"), Kommunikationsprogramm, Abendseminar series (16 themes).
- **No lead forms render on .de today.** Sitecore Web Forms for Marketers CSS is loaded, but no form is published. Lead capture is entirely email/phone via the Impressum address. **Greenfield form work for DE in Phase 1.**
- **No cookie banner on .de.** Zero markup matches `cookie | consent | gdpr | dsgvo | onetrust | cookiebot | usercentrics`. **Material DSGVO exposure today.**
- **Centers on .de**: only the legal entity (Landmark GmbH, Goethestraße 65, Offenbach am Main) is printed in the Impressum (`/about/contact-us`). All program delivery is online via Zoom. No physical centers in Germany.
- **Schedule subsystem**: separate WordPress site `landmarkschedulesde.com` (WP Engine multisite). Lists sessions as "Online Zoom-Videokonferenz". No public booking form.
- **Bugs to fix during migration (content-data, not code)**: footer Facebook/YouTube point at *Landmark Japan* accounts (template leftover); `/termsofuse` serves an expert-opinions paragraph instead of Terms; copyright reads "© 2019" everywhere; Terms cross-link to `landmarkworldwide.com/termsofuse` (English) from the Impressum.
- **Analytics**: GTM container `GTM-ND5N9X`. Same Vimeo + Rapt Media for video. Braintree + Razorpay + Beno (event/CRM platform) all loaded in CSP — investigate during Phase 1.1.
- **`api.landmarkworldwide.com`** is shared between .com and .de — likely the EC backend that fronts both sites' schedules and any account flows.

### 2.3 Architectural delta to be aware of

| Concern | .com | .de | Implication |
|---|---|---|---|
| Primary CMS | Kentico Xperience | Sitecore | Two export pipelines, not one |
| Forms | ActiveCampaign + Kentico Forms + custom (4 sinks) | None (zero forms render) | Phase-1 task: unify on one sink |
| Cookie consent | In-house Alpine.js, US-only | None | Phase-1 launch blocker (DSGVO) |
| Centers | Broken directory | Only Impressum | Greenfield model in Strapi |
| Schedules | `/ec/schedules` (Kentico Angular) | `landmarkschedulesde.com` (WP) | Keep both external; integrate via API |
| Analytics | GTM-N3B88X + Google Ads | GTM-ND5N9X | Two containers, consent-gated |
| Video | Vimeo + Rapt Media | Vimeo + Rapt Media | Same |
| Translations on the page | Some hero copy still English on .de | — | Fix during content migration |

---

## 3. Target Architecture

### 3.1 Stack (already standing)

| Layer | Tech | Status |
|---|---|---|
| CMS | Strapi v5.46.1, Postgres, S3-compatible media | **Live on Railway** ([reference-landmark-railway](memory)) |
| Frontend | Next.js 16 App Router, ISR, locale routing via `proxy.ts` | **Live on Railway** |
| Experiments | GrowthBook (cookie-based today, hosted GrowthBook on Railway as Phase 1 hardening) | Cookie-based live; hosted deferred |
| Search | Algolia OR Meilisearch (decision pending) | Not yet wired |
| Forms | New: single Next.js API route → ESP/CRM destination (HubSpot or ActiveCampaign) | Not yet built |
| Consent | New: Cookiebot OR Usercentrics OR in-house TCF banner (decision pending) | Not yet wired |
| Media | Strapi media library on S3 + Cloudflare CDN; Vimeo for hosted video | Strapi side live, CDN TBD |
| Auth | Out of scope for Phase 1 — keep `login.landmarkworldwide.com` external | — |

### 3.2 Single domain, single Strapi, locale-prefixed routing (Phase 1)

- One Strapi instance backing one Next.js app at one canonical domain — `landmarkworldwide.com` for the entire estate, today and as the 22 other ccTLDs fold in.
- Native Strapi v5 i18n: every localized type has parallel `en` and `de-DE` entries.
- Per [content-model/design.md §2.2](content-model/design.md), fallback chain is `{specific-locale} → {language-only} → en`. Phase 1 only has `en` and `de-DE`, so fallback simplifies to `de-DE → en` (with `legal-content` opted out of fallback — terms never fall back across jurisdictions).
- **Path scheme:** `en` is the default and lives at the root with **no path prefix** (e.g. `/the-landmark-forum`); every non-default locale lives under its language-region segment (e.g. `/de/the-landmark-forum`). This preserves every existing `.com` URL untouched and limits the Phase-1 301 surface to the retiring `landmarkworldwide.de` only.
- **Slug language under `/de/`**: keep English at launch (matches today's `.de`). Vanity German slugs (`/de/das-forum`) is a Phase-2 product decision — see stakeholder observation #4.

### 3.3 Routing in Next.js

- Single Next.js app, locale routing in `app/[locale]/...`.
- `en` content lives implicitly at the root; `de-DE` content lives under `/de/...`. The locale is resolved from the URL path by `middleware.ts` (already partially scaffolded in `web/`).
- The retiring `landmarkworldwide.de` domain serves only permanent 301s — every `landmarkworldwide.de/<path>` redirects to `landmarkworldwide.com/de/<path>`. The redirect handler runs on the consolidated origin.
- One sitemap index at `landmarkworldwide.com/sitemap.xml` with per-locale child sitemaps; hreflang pairs reference same-domain paths only (materially simpler than the cross-domain setup we would have needed under a domain-per-locale architecture).

### 3.4 External boundary recap (no change from [content-model/design.md §6](content-model/design.md))

| External system | Owned by | Integrated via |
|---|---|---|
| EC scheduling (`api.landmarkworldwide.com`, `/ec/schedules`) | Landmark | Next.js fetches at ISR time; on-demand revalidation on EC webhook |
| `landmarkschedulesde.com` (DE WP) | Landmark | Either consolidate into EC API, or treat as a static link target with no integration |
| Vimeo | Landmark | Embed by ID, consent-gated |
| GrowthBook | Landmark | Edge middleware reads experiment key from rendered block |
| Algolia / Meilisearch | NOI / Landmark | Strapi → search index sync via webhook |
| HubSpot or ActiveCampaign | Landmark | Single Next.js `/api/lead` route POSTs there |
| Cookiebot / Usercentrics | Landmark (procurement) | Script loaded site-wide, blocking iframe rendering until consented |

---

## 4. Content model — superseded by schema audit

**This section is now superseded by [`content-model/schema-audit.md`](content-model/schema-audit.md)** — a page-by-page audit (24 representative pages across `.com` and `.de`) that validated the original §4 proposals against actual rendered structure. The audit found several §4 items were already implemented under different names, several were misframed, and several genuine gaps that §4 missed.

### Summary of refined deltas (full detail in audit §5.1)

**New content types (3):** `seminar-instance`, `consent-record`, `impressum`.

**Extensions to existing types:**
- `program`: add `is_hub: boolean` (drop §4's proposed `sub_programs` self-rel — `related_programs` + dynamic-zone blocks cover hub rendering).
- `testimonial`: add `video` field (`shared.wistia-video`).
- `center`: add `delivery_mode` enum (`physical | online | hybrid`).
- `lead-form-config`: ~11 typed boolean + JSON additions for B2B/Coaching/Forum/General-Contact field shapes; locked-in move of `submit_destination` + `webhook_url` from `blocks.lead-form` to `lead-form-config`.
- `global-setting`: ~15 infrastructure fields (GTM containers, reCAPTCHA keys, Datadog config, consent vendor, lead default destination).
- `article`: optional `attachments` relation to `resource` for research PDFs.

**New blocks (7):** `benefit-grid`, `syllabus-accordion`, `press-archive`, `seminar-catalog`, `legal-text`, `impressum`, `subscription-features`.

**New shared components (2):** `syllabus-day`, `syllabus-segment`.

**Refactors:** `blocks.testimonial-carousel` gains `display_mode: carousel | grid` enum.

**§4 proposals dropped post-audit:**
- `legal-content.kind = impressum` — replaced by dedicated `impressum` content type.
- `program.sub_programs` self-relation — `is_hub` boolean alone is sufficient.
- `blocks.country-selector` — country selector is header chrome, not a page block.
- `shared.wistia-video` rename — already supports Vimeo/Rapt via `iframe_url`.
- `article_kind` enum — already exists as `article.kind`.
- `fields_schema` JSON on `lead-form-config` — replaced by typed boolean extensions.

**Architectural decision locked (2026-05-30):** `submit_destination` + `webhook_url` move from `blocks.lead-form` to `lead-form-config`. `consent_text` stays on the block (page-specific copy). Global default at `global-setting.lead_default_destination`. This makes the Q1 CRM choice one change in one place.

See [`content-model/schema-audit.md §5.1`](content-model/schema-audit.md) for the full delta table, [`§5.2`](content-model/schema-audit.md) for the per-field `lead-form-config` extensions, [`§5.3`](content-model/schema-audit.md) for `global-setting` infrastructure fields, and the page-by-page validation in §3 (`.com` 16 pages) and §4 (`.de` 7 pages).

<details>
<summary>Original §4 detail — kept for reference, marked as superseded</summary>

### 4.1 Content types (status after research)

| Type | Status | Notes |
|---|---|---|
| `page` | **Keep as-is** | Handles homepage, About, Newsroom landing, Research, Resources, Subscription, Forum-for-Reviewers, Vanto, Training Academy — all generic block-composed surfaces. |
| `program` | **Keep + minor extensions** | Add `is_hub` boolean + `sub_programs` self-relation for Wisdom Area / Communication Programs / Training Academy. Add `program_kind` enum: `course | seminar | masterclass | coaching | membership | training-pathway`. |
| `coach` | **Keep as-is** | Only Personal Coaching uses it today. |
| `testimonial` | **Keep as-is** | Already locale-aware, already program-linked. |
| `article` | **Refactor: add `article_kind` enum** | Today's `article` covers everything. Real .com splits into `in-the-news` (3rd-party reprints with original byline) vs `press-release` vs `independent-research` (case studies with linked PDF). Single type + enum is simpler than three types. |
| `resource` | **Keep as-is** | Books, downloadable PDFs, audio. |
| `center` | **Refactor: ship with online-only mode** | Today's schema assumes physical address. DE reality is "online only via Zoom." Add `delivery_mode` enum: `physical | online | hybrid`; make address fields nullable. Seed with the .de Impressum + the 25-country selector entries from .com. |
| `expert-opinion` | **Keep as-is** | Used by DE today, model-anywhere. |
| `legal-content` | **Keep + Impressum subtype** | German `legal-content` needs Impressum-specific structured fields (HRB number, USt-IdNr, Geschäftsführer list). Add a `legal_kind` enum: `terms | privacy | impressum | regional-disclaimer`. |
| `global-settings` | **Keep + add new fields** | Add: `default_gtm_container_id` (per locale via component map), `recaptcha_site_key`, `consent_vendor` + `consent_account_id`, `lead_destination` (`hubspot | activecampaign | webhook`), `social_links` (per locale, since .de currently points at Japan accounts). |
| `site-navigation` | **Keep as-is** | Already locale-aware. |
| `tag` | **Keep as-is** | Backs `article` and `coach.specializations` taxonomies. |
| `lead-form-config` | **Keep + add fields** | Add: `fields_schema` (JSON), `consent_text` (required, locale-aware), `submit_destination` enum, `success_redirect` URL, `recaptcha_action` string. |

### 4.2 New content types to add

| Type | Kind | i18n | Why |
|---|---|---|---|
| `seminar-instance` | Collection | Localized | Evening Seminars (22 on .com, 16 on .de) and Master Class Series (21 on .com) are catalog-style content where each item is its own page. Rather than 43+ `program` entries cluttering that type, model them as a lightweight `seminar-instance` with fields: title, slug, description (rich text), program_parent (relation to a `program` representing the series), session_count, hero_image. The `program` hub renders a paginated list of its `seminar-instance` children. |
| `consent-record` | Collection | **Not localized** | DSGVO requires us to retain a record of every consent capture (form submission + cookie consent change). Fields: timestamp, ip_hash, locale, form_id, consent_text_version, fields_submitted (redacted), recipient_endpoint, success. This is **the legal artefact**; we cannot launch without it. |

### 4.3 Existing blocks (17) — adequacy review

All 17 blocks in [content-model/block-catalog.md](content-model/block-catalog.md) cover the real-site needs *except* the items below:

- **`shared.video` vs `shared.wistia-video`** — Reality is Vimeo on both .com and .de (no Wistia detected). Rename `shared.wistia-video` to `shared.video` with a `provider` enum: `vimeo | wistia | youtube | rapt-media`. The `blocks.video-embed` block doesn't need refactoring; the underlying component does.
- **`blocks.feature-panel`** — Already exists in `cms/src/components/blocks/feature-panel.json`. Confirms it covers the "violet panel" use case from the demo. No change.
- **`blocks.expert-opinions`** — Already exists; was only used in the demo via expectation of DE content. Real DE site does have `/about/expert-opinions` so this stays in active use.

### 4.4 New blocks to add (small)

| Block | Purpose | Source pattern |
|---|---|---|
| `blocks.press-archive` | Paginated list of `article` entries filtered by `article_kind`. Backs `/about-us/newsroom/in-the-news` (~80 items, 5 pages) and `/about-us/newsroom/press-releases`. | `.com /about-us/newsroom/*` |
| `blocks.seminar-catalog` | Paginated grid of `seminar-instance` linked to a parent `program`. Backs `/advanced-programs/evening-seminars` (22 items) and `/advanced-programs/master-class-series` (21 items). | `.com /advanced-programs/{evening-seminars,master-class-series}` |
| `blocks.legal-text` | Long-form legal content with anchored sections + "last updated" + owner. Required because `legal-content` cannot fall back across locales. | `.com /privacypolicy`, `.com /terms-of-use`, `.de /privacy-policy`, `.de /termsofuse` |
| `blocks.impressum` | Structured Impressum block (only Germany cares). Renders the legal-entity fields from a `legal-content` entry with `legal_kind: impressum`. | `.de /about/contact-us` Impressum block |
| `blocks.subscription-features` | Membership feature list + price + monthly/annual toggle + payment terms. Backs `/subscription`, `/subscription-canada`, `/subscription-discounts`. | `.com /subscription` |
| `blocks.country-selector` | The 25-country dropdown that's in every header today. Renders from the `center` collection (`delivery_mode: physical` + `region_dropdown_visible: true`). | Both sites' header chrome |

### 4.5 Refactors of existing blocks

- **`blocks.lead-form`**: keep, but extend `submit_destination` enum and require a `consent_text` rich-text field with a non-empty validator. Per-locale consent text is mandatory for DE.
- **`blocks.video-embed`**: rename internal field `wistia_video` → `video` (the new generic shared component). Maintain a Strapi migration that converts existing entries.

</details>

---

## 5. URL and SEO strategy

### 5.1 URL strategy under the consolidated domain

Every existing URL on both source sites must either render the same content at the same path on the consolidated domain or 301 to its new equivalent. SEO continuity is a programme-level non-negotiable per the feasibility doc.

**For `.com` URLs (the easy case):**
- Default: **zero path change**. `en` is implicit at the root, so every existing `.com` URL keeps its exact path on the consolidated site.
- Re-pointing exceptions inside `.com`:
  - `/contactusoffices` → either revive (as a working centers directory backed by `center` collection) or 301 to `/contactus`.
  - `/Home` → 301 to `/`.

**For `.de` URLs (cross-domain consolidation):**
- Every `landmarkworldwide.de/<path>` URL gets a permanent (301) redirect to `landmarkworldwide.com/de/<path>` on the consolidated domain.
- Slugs under `/de/` stay English at launch (matching today). Vanity German slugs is a Phase-2 product decision (stakeholder observation #4).
- Local re-pointing exceptions inside the German content:
  - `/termsofuse` → `/de/terms-of-use` and render real Terms (currently broken).
  - `/about/contact-us` → `/de/contactus` (consolidates path naming with `en`).

**301 source of truth:** a `redirects.json` in `web/` consumed by Next.js `redirects()` in `next.config.js`. Generated from a CSV inventory of every existing URL on both source sites + their target on the consolidated domain. Estimated ~30–60 redirect rules for Phase 1 (the `.com` exceptions plus the cross-domain `.de` rules); the rule set grows by ~20–50 each time another ccTLD folds in during Phase 2+.

### 5.2 hreflang + canonicalization

- Every page that exists in both `en` and `de-DE` emits `<link rel="alternate" hreflang="x">` pairs pointing to same-domain paths (`landmarkworldwide.com/...` and `landmarkworldwide.com/de/...`). Same-domain hreflang is materially simpler than the cross-domain setup we would have needed under a two-domain architecture.
- Every page has a `shared.seo` component with overridable canonical (default = self, always on the consolidated domain).
- `x-default` points to the `en` variant at the root.

### 5.3 Sitemaps

- One sitemap index at `landmarkworldwide.com/sitemap.xml` with per-locale child sitemaps (`sitemap-en.xml`, `sitemap-de.xml`), all generated from Strapi `getMany` queries filtered by locale + publish status.
- Submitted to Google Search Console under the consolidated `landmarkworldwide.com` property. The existing `landmarkworldwide.de` GSC property is **kept active** during the recovery window to track the 301-from-`.de` signals and confirm cross-domain consolidation is succeeding.

### 5.4 robots.txt and Google Search Console

- robots.txt allows all, references the sitemap index.
- Pre-launch: confirm the `landmarkworldwide.com` GSC property covers the consolidated domain and that the existing `landmarkworldwide.de` GSC property is still verified and tracking, so we can watch 301-recovery signals from both sides.
- Post-launch monitoring: both properties watched daily for the first two weeks, then weekly until indexing parity is reached. Indexing parity check = count of `/de/*` URLs indexed under the `.com` property vs the count of URLs previously indexed under the `.de` property.

### 5.5 Cross-domain consolidation: baseline + recovery plan

Migrating from two domains (`.com` + `.de` today; `.com` + 23 ccTLDs eventually) to one (`.com`, with the others 301'd) is a real SEO event. Google's official guidance is that 301s preserve link equity, but in practice the recovery curve takes 6–8 weeks and there is transient ranking downside during the consolidation window.

- **Baseline before cutover.** Snapshot indexed URL count + impressions + clicks per page on `.de` from GSC (+ Ahrefs / SEMrush if Landmark uses them) at three points: two weeks, one week, and the day before launch. Lock those numbers as the pre-migration baseline.
- **Cutover plan for `.de`.** Pre-stage DNS TTL to 300s a week before launch. At cutover, atomic flip to the redirect handler on the consolidated origin. Redirects serve `Cache-Control: max-age=2592000` (30 days) and include the original path in the 301 destination.
- **Recovery window.** Expect 4–8 weeks for German-locale URLs to fully re-index under the consolidated domain. Weekly diff on GSC: indexed-URL count for `/de/*` should trend from 0 to the baseline `.de` total.
- **Risk mitigation if recovery stalls.** Submit the `/de` sitemap explicitly; manual URL-inspection for the top 10 highest-traffic legacy `.de` URLs; check for hreflang errors; check for crawl-block in robots.txt. If indexing falls more than 25% below baseline after 8 weeks, **pause Phase 2** (the other 22 ccTLDs) and root-cause before proceeding.
- **Named SEO owner is required.** Landmark must name an SEO owner who can baseline, monitor recovery, and call the all-clear before Phase 2 starts. Now a Section-C role in the stakeholder doc.

---

## 6. Lead-capture consolidation

### 6.1 Target state

One block (`blocks.lead-form`) configured by one collection (`lead-form-config`) pointing at one Next.js API route (`/api/lead`) that POSTs to one CRM destination plus writes a `consent-record` to Strapi.

### 6.2 Form inventory & migration

| Today's form | New `lead-form-config` entry | Page placement | Fields |
|---|---|---|---|
| .com Forum info-request (ActiveCampaign) | `forum-info-request` | `/the-landmark-forum` (en) | First/Last name, Email, Phone, Country, Interests (4 checkboxes), Email opt-in, reCAPTCHA v2 |
| .com `/contactus` (Kentico) | `general-contact` | `/contactus` (`en`) + `/de/contactus` (`de-DE`, new — no German form exists today) | First/Last name, Email, Phone, Reason (dropdown), Preferred method (radio), Message, reCAPTCHA v3 |
| .com Personal Coaching (custom) | `personal-coaching` | `/advanced-programs/personal-coaching-program` (en only — not offered DE) | Name, Email, Phone (+ country code), Time Zone, Preferred contact time |
| .com Corporate B2B (homepage + `/about-us/corporate-consulting`) | `corporate-b2b` | `/` and `/about-us/corporate-consulting` (en only) | Name, Title, Email, Company, Industry, Phone, Employee Count, Breakthrough question |
| .de Forum info-request | `forum-info-request` (de-DE) | `/de/the-landmark-forum` | Same as .com EN + **DSGVO consent + Anrede** |
| .de General contact | `general-contact` (de-DE) | `/de/contactus` (new — no German form exists today) | Same as .com EN + **DSGVO consent + Anrede** |

### 6.3 Destination

**Open decision** (see §11):
1. **HubSpot** — recommended if Landmark is open to it. Modern, single CRM of record, native forms API, native consent management.
2. **ActiveCampaign** — Landmark already uses this for the Forum form. Lower-friction continuation.
3. **In-house Postgres + webhook → Landmark CRM** — only if both above are vetoed.

### 6.4 Consent + DSGVO

- Every form has a required `consent_text` rich-text field on the `lead-form-config` entry (per-locale).
- Submit handler in `/api/lead`:
  1. Verifies reCAPTCHA token.
  2. Persists `consent-record` to Strapi (timestamp, hashed IP, locale, form_id, consent_text_version, fields submitted with PII redacted to a hash, recipient endpoint).
  3. POSTs to destination CRM.
  4. Returns success + success-message render.
- Per-page consent text for DE will be drafted in Phase 1.2 with Landmark legal (see §11 open decisions).

### 6.5 reCAPTCHA

Keep `.com`'s existing site keys (`6LefvIYpAAAAAOnPyLOQ1QVl14TDsZXBhGF43bMR` v2 + `6LeO7ZUUAAAAAHgbPHJPBqykTP6MplLYS1lbUppu` v3) — these are tied to Landmark's Google Cloud account, no reason to re-issue.

---

## 7. Localization strategy (en ↔ de-DE)

### 7.1 What's localized

- **Localized + translated** (most content): Program, Page, Testimonial, Article, Coach.title/bio, Tag.label, Site nav labels, Hero copy, all rich text.
- **Localized but not translated** (per-locale entries, no fallback): Center (DE has only Impressum; US uses the country selector), Legal-content (terms differ jurisdictionally), Lead-form-config consent text.
- **Globally shared** (one canonical, never per-locale): Global Settings (94%, 3.5M, brand colours), default OG image, EC API base URL.
- **Per-locale operational config**: Site Navigation structure (DE has shallower nav — fewer items), Social links (DE must point at correct DE Facebook/YouTube, not Japan accounts), GTM container ID.

### 7.2 What stays English on the German site (deliberate)

- Brand name "Landmark", "The Forum" — preserved in source text even when surrounded by German.
- Trademarked phrases like "Always Already Listening™" — left in English with the trademark glyph (existing pattern).
- Personal names in testimonials, faculty list — names don't translate.

### 7.3 Translation workflow

Per [content-model/design.md §5](content-model/design.md). Phase 1 simplification:

1. Global Editor authors EN entry.
2. Editor triggers Translate → DE; DeepL fills the German fields as `mt-draft`.
3. DE Translation Reviewer reviews + edits + publishes.
4. ISR re-renders DE pages within ~60s.

For Phase 1 we will set DeepL up rather than building a translation-vendor abstraction. Switch to OpenAI/Google later if needed.

### 7.4 What's *not* translated and *not* yet authored

- **Faculty bios** — neither site has them today. Out of scope for Phase 1.
- **Centers / location pages** — DE only has Impressum; US has none. Phase 1 ships a minimal `center` entry per Impressum + 25-country selector entries with `delivery_mode: online` or `external-domain`. Real center pages are a future content workstream.
- **Personal Coaching, Wisdom, Training Academy on .de** — not offered in Germany. Pages don't exist in `de-DE`; nav for DE omits them. fallback to EN is *off* for these (we don't want to silently show English-only Coaching to a German visitor).

---

## 8. Migration data flow (Kentico .com + Sitecore .de → Strapi)

### 8.1 Per-CMS export approach

**Kentico Xperience (.com):**
- Use Kentico's built-in REST API (`/rest/...`) or the `cms.documentengine` table queries to dump every page node + metadata + content + media references.
- Kentico stores localized media via `?lang=en-US` query param — preserve language code in export.
- Custom Python script per page-type to transform Kentico fields → Strapi schema → POST via Strapi REST API.

**Sitecore (.de):**
- Use Sitecore Item Service REST (`/sitecore/api/ssc/item/...`) authenticated to dump the item tree.
- For each Sitecore template, define a mapping to a Strapi content type + block composition.
- Sitecore field-values in DE are German strings; map straight in as the localized `de-DE` field.

### 8.2 Media handling

- For each media reference in the export (image, PDF, video poster), download from the source CMS's CDN (`cdn02.landmarkworldwide.com` for shared media; site-specific for the rest), re-upload to Strapi's S3 media library, replace the URL in the imported entry.
- Preserve filename and alt text. Generate WebP variants on import.

### 8.3 Block composition mapping

- Most page bodies in Kentico/Sitecore are *unstructured rich text*. The migration must parse this rich text and emit a sequence of typed blocks (`hero` first, then `rich-text`, then any embeds it can detect — Vimeo iframe → `video-embed`).
- For pages where the source CMS *does* expose structured sections (e.g. Kentico's "Web Parts" zones), map each web-part type to a target block.

### 8.4 Pre-launch dry-runs

- Run the full export → transform → import pipeline against a staging Strapi at least three times before launch. Each run produces a delta report (pages added, pages changed, pages missing). Final run is the launch run.

### 8.5 Content QA

- Per-page side-by-side diff (Old URL vs Staging URL screenshot) in a manual QA spreadsheet. Two passes:
  - Visual diff with Playwright + Pixelmatch.
  - Manual editorial review by Landmark content owners (the named EN + DE owners).

---

## 9. Phased delivery plan

Estimates are in engineering-days, assuming two engineers + 0.5 PM + 0.5 designer + Landmark content reviewer time.

### Phase 1.0 — Hardening (1 week)

- Hosted GrowthBook on Railway (deferred from demo).
- Cookiebot / Usercentrics procurement + integration scaffolding (decision pending; see §11).
- Cloudflare in front of Railway (or stick with Railway's edge — confirm).
- Postgres backup policy hardened, off-platform snapshots.
- Strapi RBAC roles configured: Super Admin, Global Editor (EN), DE Translation Reviewer, DE Legal Reviewer.

### Phase 1.1 — Content model finalization (1 week)

- Apply the additions and refactors from §4 to the Strapi schema:
  - Add `seminar-instance` content type.
  - Add `consent-record` content type.
  - Extend `program` (`is_hub`, `program_kind`, `sub_programs`).
  - Extend `article` (`article_kind`).
  - Extend `center` (`delivery_mode`).
  - Extend `legal-content` (`legal_kind`).
  - Extend `lead-form-config` (`fields_schema`, `consent_text`, etc.).
  - Extend `global-settings` (per-locale GTM, reCAPTCHA keys, lead destination, social links).
  - Add new blocks: `press-archive`, `seminar-catalog`, `legal-text`, `impressum`, `subscription-features`, `country-selector`.
  - Rename `shared.wistia-video` → `shared.video` with provider enum.

### Phase 1.2 — DSGVO + consent infrastructure (1.5 weeks)

- Cookiebot/Usercentrics integration in `app/[locale]/layout.tsx`.
- Conditional rendering of Vimeo/Rapt embeds based on consent category.
- `/api/lead` Next.js route + `consent-record` persistence.
- Draft DSGVO consent text with Landmark legal (per-locale, per-form).
- Consent banner test pass on incognito + cleared-cookie scenarios.

### Phase 1.3 — Lead-form consolidation (1 week)

- One `blocks.lead-form` implementation that reads `lead-form-config` and renders the configured fields.
- One destination integration (HubSpot or ActiveCampaign) per the §11 decision.
- Backwards-compat: ActiveCampaign continuation path if Landmark vetoes a switch.
- reCAPTCHA v3 integration on every form; v2 fallback on the Forum form.

### Phase 1.4 — Content migration tooling (2 weeks)

- Kentico export script (.com).
- Sitecore export script (.de).
- Rich-text → block-composition transformer.
- Media migration: downloader + uploader + URL rewriter.
- Per-content-type field mappers.
- Run the pipeline against staging; produce content delta report.

### Phase 1.5 — Editorial QA + content sign-off (2 weeks)

- Side-by-side visual diff for every URL pair (old vs new staging).
- Manual review by Landmark's named EN + DE owners.
- Fix-bug loop until both owners sign off.
- Translation review pass on DE with Landmark's DE reviewer.

### Phase 1.6 — Frontend completeness (2 weeks, runs in parallel with 1.4–1.5)

- Implement any new blocks introduced in Phase 1.1 (press-archive, seminar-catalog, legal-text, impressum, subscription-features, country-selector).
- Pagination handling for press archive (~80 items, 5 pages) and seminar catalogs (~22 items).
- 404 + error pages per locale.
- Header chrome with correct DE social links + working country selector.
- DE footer fixes (correct social handles, 2026 copyright, real Terms link, working Datenschutz link).

### Phase 1.7 — SEO + 301s + analytics (1 week)

- `redirects.json` generated from URL inventory — covers both the `.com` re-pointing exceptions and the cross-domain `.de → .com/de/` rules.
- DNS plan for `landmarkworldwide.de`: pre-stage low TTL one week pre-launch, atomic flip to the redirect handler at cutover, keep the domain registered indefinitely.
- One sitemap index on `landmarkworldwide.com` with per-locale children.
- hreflang pairs on every dual-locale page (same-domain — no cross-domain hreflang needed).
- One consolidated GTM container with consent gating (see stakeholder observation #9 — which of the two existing containers to keep as the basis).
- Both GSC properties (`.com` + `.de`) confirmed active for the recovery-monitoring window.
- Pre-launch baseline snapshot of `.de` indexing per §5.5.

### Phase 1.8 — Launch + post-launch monitoring (1 week)

- DNS cutover plan (low-TTL pre-cut, atomic flip, 24h watch).
- Per-region GSC monitoring for 2 weeks.
- Indexing parity check daily for week 1.
- Performance baselining (Web Vitals, LCP, CLS).
- War-room week 1.

### Total estimate

| Phase | Duration | Cumulative |
|---|---|---|
| 1.0 Hardening | 1 wk | 1 wk |
| 1.1 Content model | 1 wk | 2 wk |
| 1.2 DSGVO | 1.5 wk | 3.5 wk |
| 1.3 Forms | 1 wk | 4.5 wk |
| 1.4 Migration tooling | 2 wk | 6.5 wk |
| 1.5 Editorial QA | 2 wk | 8.5 wk |
| 1.6 Frontend (parallel) | 2 wk | — |
| 1.7 SEO + 301s | 1 wk | 9.5 wk |
| 1.8 Launch | 1 wk | 10.5 wk |
| Buffer (15%) | ~1.5 wk | **~12 wk** |

**End-to-end: ~12 calendar weeks** with two engineers + 0.5 PM + 0.5 designer working full-time and Landmark content owners responsive within 48h. Add ~2 weeks if a HubSpot/ActiveCampaign decision is delayed or if a third migration source (e.g. `landmark-online.com` content) is added.

---

## 10. Implementation prerequisites

Before Phase 1.0 starts, these must be true:

1. **Named content owners on Landmark's side** — one for EN (.com), one for DE (.de). Sign-off authority on content QA and translation review.
2. **Named legal owner on Landmark's side** — for DSGVO consent text drafting + Impressum + Terms.
3. **Decision on lead-capture destination** (HubSpot vs ActiveCampaign vs in-house). See §11.
4. **Decision on consent vendor** (Cookiebot vs Usercentrics vs in-house TCF). See §11.
5. **Access provisioned to source CMSes** — Kentico admin (.com) read access for export; Sitecore admin (.de) read access for export.
6. **Access provisioned to `api.landmarkworldwide.com`** — for integration with the EC scheduling system (read-only is fine for Phase 1; we only render upcoming sessions).
7. **DNS control** — Landmark must commit to a DNS cutover window with low-TTL pre-stage.
8. **Google Search Console + Google Tag Manager admin access** — for sitemap submission and GTM container review.

---

## 11. Open decisions needing Landmark stakeholder input

These are blocking decisions, not nice-to-haves. None of them are technical preferences — they're product or commercial calls.

1. **CRM / ESP destination for leads.** HubSpot is a structural upgrade (modern, single source of truth). ActiveCampaign is incumbent for the Forum form. Pick one. Default if no answer: keep ActiveCampaign, integrate all four forms there.
2. **Cookie consent vendor.** Cookiebot is fastest to launch with strong DSGVO defaults. Usercentrics is German-domiciled which is a soft signal for DE-market preference. In-house TCF banner is buildable but adds risk. Default if no answer: Cookiebot.
3. **Schedule integration scope.** Do we read schedules from `api.landmarkworldwide.com` (the EC system) for both .com and .de, or does .de stay pointed at `landmarkschedulesde.com` (WP)? Default if no answer: .com reads EC, .de keeps WP link target with no integration. (Cleaner: consolidate to EC for both. Riskier in Phase 1.)
4. **Locale-specific slug strategy.** English slugs everywhere (today) vs vanity German slugs (e.g. `/das-forum`). SEO equity argues for English-slug preservation; brand argues for native-language. Default if no answer: English slugs everywhere, vanity slugs a Phase 2 product call.
5. **Treatment of the `landmark-online.com` subscriber portal and `landmarkconnect.com` community.** Both stay external in Phase 1 (out-of-scope). Confirm.
6. **Vanto Group treatment.** Cross-link only (today's reality) or full landing page in Strapi? Default: cross-link only.
7. **`/contactusoffices` (.com)**: revive as a working centers directory, or 301 to `/contactus`? Default: 301 to `/contactus`, revive only when there's content for it.
8. **GTM container reuse.** Use the existing GTM-N3B88X (.com) and GTM-ND5N9X (.de) containers, or new containers tied to the new property? Default: reuse existing, swap origins inside GTM.
9. **DE social handles.** The .de footer is wrong today — points at Landmark Japan. What are the correct DE Facebook / YouTube handles? Default: omit them at launch, surface them when Landmark provides.
10. **Faculty content.** Both sites have a "Meet Our Faculty" page that lists names with zero bios. Authored bios is a content workstream — in scope or not? Default: not in Phase 1.

---

## 12. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Kentico export incomplete (broken pages on `.com` today have no clean source data) | High | Medium | Treat broken pages as redesign opportunities, not migrations. List in scope explicitly; author from scratch where needed. |
| Sitecore export complexity (DE) | Medium | Medium | Build the Sitecore exporter in Phase 1.1, validate against full content set in Phase 1.4 dry runs. Buy a Sitecore-export-tool license if hand-rolling proves too slow. |
| DSGVO consent text drafting blocked on Landmark legal | High | High | Start consent text drafting on day 1 of Phase 1.0. Don't wait for code. |
| CRM destination decision delayed | Medium | High | Build the lead-form against a configurable destination interface so swapping vendors is a config change, not a code change. |
| Lost SEO equity during cutover | Medium | High | Per-page 301s; staging-side hreflang verified; GSC indexing parity monitored. |
| EC scheduling API not available for Strapi integration | Medium | Medium | Render schedule widget as a link-out for Phase 1 if necessary, integrate API in Phase 2. |
| Translation reviewer bandwidth on Landmark side | Medium | Medium | Lock in named reviewer + commit hours per week before Phase 1.5 starts. |
| Demo content / seed data leaking to production | Low | High | `SEED_RESET` must be `false` in prod. CI check rejects deploy if `SEED_RESET=true` is set on the prod service. |
| Domain registrar / DNS surprises at cutover | Low | High | Verify DNS control + TTLs at least 7 days pre-cut. |
| Vendor lock-in via Cookiebot / Usercentrics | Low | Low | Both are TCF-standard, swappable. Build a thin facade. |

---

## 13. Success criteria for Phase 1 launch

The launch is "green" when **all** of the following are true:

1. **URL parity**: every URL on `landmarkworldwide.com` and `landmarkworldwide.de` either renders the same content at the same path on the new stack, or 301s to a documented equivalent.
2. **hreflang parity**: every dual-locale page emits correct `<link rel="alternate" hreflang="…">` pairs.
3. **Lead-capture parity**: all five forms function end-to-end. Test leads land in the destination CRM. Consent records persist. reCAPTCHA passes.
4. **DSGVO baseline**: a TCF-compliant consent banner renders on every .de page on first load. No tracking pixels or third-party iframes fire before consent. Per-form consent text reviewed + signed by Landmark legal.
5. **DE bug fixes shipped**: correct social handles (or omitted), 2026 copyright, real DE Terms of Use, working `/contactus` form.
6. **Content sign-off**: Landmark EN owner signs off on .com. Landmark DE owner signs off on .de.
7. **Performance baseline**: Lighthouse mobile ≥85 on homepage and Forum page, on both domains.
8. **Indexing baseline**: Google Search Console shows no spike in 4xx/5xx, no hreflang errors, no "Submitted URL marked noindex" findings for the first 7 days.
9. **Monitoring**: error budgets and uptime alerting active on the Strapi service, Next.js service, and `/api/lead` route. PagerDuty integration with NOI on-call.
10. **Rollback plan**: documented, tested. A bad cutover can be DNS-reverted within 30 minutes.

---

## 14. What this document doesn't cover (yet)

- **Detailed Strapi schema diffs** — will be a per-PR deliverable in Phase 1.1.
- **Editorial training materials** for Landmark's EN + DE editors — Phase 1.5 deliverable.
- **GrowthBook experiment plan** for post-launch optimization — Phase 2 deliverable.
- **Search integration spec** — Algolia/Meilisearch decision is Phase 2.
- **The 22 remaining regional sites' onboarding** — separate plan once Phase 1 is in market.

---

## Appendix A — URL inventory (high-level)

To be expanded into the full 185-row CSV during Phase 1.0 (referenced by `redirects.json` generation).

**Sample slice (Forum + About):**

| Old URL | New URL (in stack) | Notes |
|---|---|---|
| `landmarkworldwide.com/the-landmark-forum` | `landmarkworldwide.com/the-landmark-forum` | Page entry `slug=/the-landmark-forum`, locale=en |
| `landmarkworldwide.com/the-landmark-forum/syllabus` | same | Page entry under nested route |
| `landmarkworldwide.com/the-landmark-forum/how-the-forum-works` | same | Page |
| `landmarkworldwide.com/the-landmark-forum/attend-an-introduction-to-the-landmark-forum` | same | Page (lead-form landing) |
| `landmarkworldwide.com/contactusoffices` | `landmarkworldwide.com/contactus` | **301** until centers content exists |
| `landmarkworldwide.com/Home` | `landmarkworldwide.com/` | **301** |
| `landmarkworldwide.de/the-landmark-forum` | `landmarkworldwide.de/the-landmark-forum` | Page entry locale=de-DE |
| `landmarkworldwide.de/about/contact-us` | `landmarkworldwide.de/contactus` | **301** (consolidate path naming) |
| `landmarkworldwide.de/termsofuse` | `landmarkworldwide.de/terms-of-use` | **301** + real content (currently broken) |

## Appendix B — Existing repo state (as of 2026-05-29)

- `cms/` — Strapi v5.46.1, 13 content types in `cms/src/api/`, 17 blocks + 14 shared components in `cms/src/components/`, lifecycle hook `cms/src/lifecycles/revalidate.ts`, seed system `cms/src/bootstrap/seed.ts`.
- `web/` — Next.js 16 App Router, locale routing scaffolded, cookie-based GrowthBook variants live, ISR enabled.
- `content-model/` — [`design.md`](content-model/design.md) (content architecture), [`block-catalog.md`](content-model/block-catalog.md) (editorial library).
- Docs (`README.md`, `ARCHITECTURE.md`, `DEMO_BRIEF.md`, `DEMO_SCRIPT.md`, `EDITOR_WALKTHROUGH.md`) — demo-era and being kept as reference.
- Live infra: Railway (Strapi + Postgres + Next.js + GrowthBook). See [reference-landmark-railway](memory) for service IDs + URLs + credentials.
