# Content Model Design

**Version:** 0.1 (initial draft)
**Date:** 2026-05-28
**Status:** Internal review

This document defines the content architecture for Landmark Worldwide's consolidated Strapi v5 platform. It is the input to schema implementation, editor training, and per-locale migration planning.

---

## 1. Guiding Principles

These principles resolve trade-offs throughout the design and should be the tiebreakers for any future schema change.

1. **Program is the core entity, not the page.** The estate is built around offerings (Forum, Advanced Course, Communication, Leadership, Coaching). The model treats Program as a first-class type with structured fields; pages are composed around programs, not the other way around.
2. **Translation over variation.** Live inspection confirmed all six sampled regional sites run substantially identical information architecture, with content translated rather than restructured. The model assumes content shape is shared across locales and only the words change. Most content flows through a machine-translation-then-human-review pass per locale (matching Landmark's existing translation team operation). Regional divergence is handled by leaving locale fields empty (with fallback) or by per-locale entries on a small number of locale-aware collections (Center, Article).
3. **Editors compose, they don't build.** Editors place blocks from a defined catalog into a page's dynamic zone. They never assemble freeform HTML or arrange a CSS grid. This is the explicit Elementor replacement strategy from the feasibility doc and the principal lever for brand consistency at scale.
4. **External systems stay external.** The EC scheduling system is the system of record for course schedules and enrollment. Strapi stores the *content* about programs (description, outcomes, logistics text) and references EC for live schedule data via API at render time. The same boundary applies to LandmarkConnect (community), Wistia (video hosting), and any future ESP/CDP.
5. **Global brand constants live in one place.** The 94% statistic, the 3.5M graduates figure, brand colours, and other constants used identically across all locales live in a single `global-settings` single type, not duplicated into each locale's page content. Editors can't accidentally desync them.
6. **Explicit, not generic.** Block components have specific names and shapes (`blocks.stat-callout`, `blocks.value-pillars`) rather than one generic "section" block configured by an editor. This makes editor choices safer, the schema legible, and the migration mapping mechanical.

---

## 2. Locale Strategy

### 2.1 Locale Set

24 locales, mapped from the regional domain estate:

| Locale | Region | Source CMS | Phase |
|---|---|---|---|
| `en` | United States (default) | Kentico | 2 |
| `en-GB` | United Kingdom | Kentico | 2 |
| `en-CA` | Canada (English) | Kentico | 2 |
| `en-AU` | Australia | Kentico | 2 |
| `en-NZ` | New Zealand | Kentico | 2 |
| `en-IN` | India | Kentico | 2 |
| `en-SG` | Singapore | Kentico | 2 |
| `en-ZA` | South Africa | Sitecore | 3 |
| `fr-CA` | Canada (Français) | Sitecore | 3 |
| `fr-FR` | France | Sitecore | 3 |
| `de-DE` | Germany | Sitecore | 3 |
| `da-DK` | Denmark | Sitecore | 3 |
| `ja-JP` | Japan | Sitecore | 3 |
| `th-TH` | Thailand | Sitecore | 3 |
| `es-MX` | Mexico / Colombia | Sitecore | 3 |
| `pt-BR` | Brazil | WordPress + Elementor | 1 |
| `zh-HK` | Hong Kong | WordPress + Elementor | 1 |
| `en-KE` | Kenya | WordPress + Elementor | 1 |
| `tr-TR` | Turkey | WordPress (WPBakery) | 1 |
| `es-US` | US (Español) | WordPress | 1 |
| `ko-KR` | South Korea | IMWeb | 1 |
| `it-IT` | Italy | (TLS broken) | 4 |
| `nl-NL` | Netherlands | (TLS broken) | 4 |
| `sv-SE` | Sweden | (TLS broken) | 4 |

`en` is the default and the fallback root for any locale that has not yet translated a given entry.

### 2.2 Fallback Chain

Strapi v5's i18n plugin supports per-locale entries with explicit fallback configured at the API layer. The chain we'll apply:

```
{specific-locale} → {language-only} → en
```

Examples:
- `fr-CA` missing → try `fr-FR` → fall back to `en`
- `de-DE` missing → no `de` parent → fall back to `en`
- `en-AU` missing → fall back to `en`

This is implemented in the Next.js data-fetching layer (not in Strapi itself), which means we can adjust fallback policy per content type if needed (e.g. legal content should *never* fall back, to avoid serving the wrong jurisdiction's terms).

### 2.3 What Is Localized vs Shared

| Localization mode | Examples | Mechanism |
|---|---|---|
| **Fully localized** (per-locale entry, translated) | Page, Program, Testimonial, Article, Coach bios, Site nav labels | `pluginOptions.i18n.localized: true` on the content type |
| **Locale-scoped only, no translation** (each locale has its own distinct entries, no fallback) | Center / Location, regional Events, regional contact info | `localized: true` on the type but treated as a per-locale collection at the application layer |
| **Globally shared** (one canonical value, never per-locale) | 94% statistic, 3.5M graduates, brand colours, default OG image, Wistia account ID, EC API endpoint | `global-settings` single type with i18n disabled |
| **Per-locale operational config** (one per locale, no translation overlay) | Header nav structure (locale may omit a nav item), footer links, language-switcher behaviour | Single type with `localized: true` — editors build the structure once per locale |

### 2.4 Legal & Compliance Carve-out

Per the Risk Register, compliance content (GDPR notices, regional disclaimers, terms of service) is medium risk for accuracy and must be reviewed regionally before launch. The model handles this by:

- A `legal-content` collection with strict per-locale entries (no fallback)
- A required `legal-owner` field naming the regional legal contact accountable for each entry
- UAT sign-off per locale is a go-live gate, enforced in process, not in schema

---

## 3. Content Types

### 3.1 Catalog

| Type | Kind | i18n | Purpose |
|---|---|---|---|
| [`page`](strapi/src/api/page/content-types/page/schema.json) | Collection | Localized | Generic landing pages with composable block layout. Homepage (slug `/`), About, Newsroom landing, Research, Resources, etc. |
| [`program`](strapi/src/api/program/content-types/program/schema.json) | Collection | Localized | Core offering: Landmark Forum, Advanced Course, Communication Curriculum, Leadership, Coaching, and any future programs. Structured fields + optional supplementary blocks. |
| [`coach`](strapi/src/api/coach/content-types/coach/schema.json) | Collection | Localized | Personal coaching team. Currently only surfaced on the Coaching program. |
| [`testimonial`](strapi/src/api/testimonial/content-types/testimonial/schema.json) | Collection | Localized | Participant quotes with attribution. Reused across programs via relations and surfaced in `blocks.testimonial-carousel`. |
| [`article`](strapi/src/api/article/content-types/article/schema.json) | Collection | Localized | Newsroom and Research articles. Authored long-form content with publish date. |
| [`resource`](strapi/src/api/resource/content-types/resource/schema.json) | Collection | Localized | Downloadable assets (PDF, audio, video). Title, description, file, language. |
| [`center`](strapi/src/api/center/content-types/center/schema.json) | Collection | Localized (per-locale, no fallback) | Regional offices and presentation centers. Address, contact, hours. |
| [`expert-opinion`](strapi/src/api/expert-opinion/content-types/expert-opinion/schema.json) | Collection | Localized | Third-party expert validation (observed on DE site, model accommodates anywhere). |
| [`legal-content`](strapi/src/api/legal-content/content-types/legal-content/schema.json) | Collection | Localized (per-locale, no fallback) | Terms, privacy, GDPR notices, regional disclaimers. Owner field required. |
| [`global-settings`](strapi/src/api/global-settings/content-types/global-settings/schema.json) | Single | **Not localized** | Brand constants: 94%, 3.5M, brand colours, default OG image, external service IDs (Wistia, EC, Algolia index). |
| [`site-navigation`](strapi/src/api/site-navigation/content-types/site-navigation/schema.json) | Single | Localized | Header nav, footer nav, language-switcher labels per locale. |

### 3.2 Per-Type Detail

#### `page`

Generic, block-composed landing surface. Used for the homepage (one entry per locale with `slug: "/"`), About, Newsroom landing, Research, Resources, Vanto Group, and any future bespoke landing pages.

**Key fields:**
- `title` (localized) — editorial title (also drives the slug if not overridden)
- `slug` (localized, unique per locale) — URL path, supports localized paths (e.g. `/programs` in `en`, `/programmes` in `en-GB` if desired, `/programas` in `pt-BR`)
- `seo` (component, `shared.seo`) — meta title, description, OG image override, canonical URL, robots directives
- `blocks` (dynamic zone) — the editorial block composition; see [block-catalog.md](block-catalog.md)
- `parent` (relation → self) — optional, for nested page structure (About > Leaders > [person])

**Rationale:** A single `page` type handles the long tail of bespoke landing pages without needing a new schema per page. The homepage's canonical structure (Hero → Stat → 3-Pillar → Program Grid → Testimonials → CTA) is enforced editorially by seeding the entry and locking certain blocks in the editor's component library, not by hardcoding it as a separate type.

#### `program`

The core offering entity. One entry per program *line* per locale (e.g. "The Landmark Forum" in `en`, "Das Landmark Forum" in `de-DE`, "Fórum Landmark" in `pt-BR` — all variants of the same canonical entry).

**Key fields:**
- `title` (localized) — program name as displayed
- `slug` (localized, unique per locale)
- `category` (enum) — `forum | advanced | communication | leadership | coaching | other`
- `summary` (localized rich text) — short positioning statement
- `description` (localized rich text) — long-form description
- `outcomes` (localized, repeatable component `shared.outcome`) — bulleted learning outcomes
- `duration_text` (localized) — human-readable duration (e.g. "3 days, 9am–10pm"). Structured scheduling lives in EC, not here.
- `hero_image` (media, **not** localized — shared across locales) — overridable via per-locale `hero_image_override`
- `hero_image_override` (media, localized, optional)
- `intro_video` (component, `shared.wistia-video`, localized) — Wistia embed
- `lead_form_enabled` (boolean, localized) — whether to render the lead-capture block on this program in this locale
- `lead_form_config` (relation → `lead-form-config`, optional) — for programs with non-default form fields (e.g. Coaching adds timezone)
- `coaches` (relation, many-to-many → `coach`) — only populated for coaching programs
- `testimonials` (relation, many-to-many → `testimonial`) — surfaced in the program's testimonial block
- `related_programs` (relation, many-to-many → self) — for "see also" surfaces
- `ec_program_id` (string, **not** localized) — the program identifier in the EC scheduling system; powers schedule widget lookups
- `pricing` (component, `shared.pricing`, localized, optional) — only used by Coaching today
- `additional_blocks` (dynamic zone) — supplementary blocks beyond the structured fields, for program-specific surfaces (e.g. DE's "Expert Opinions" panel)

**Rationale:** Structured fields give a consistent program-page template across all locales (the inspection found this structure was identical in all 6 sites). The optional `additional_blocks` dynamic zone is the escape hatch for genuine regional divergence (DE Expert Opinions, future regional content) without forcing the schema to enumerate every variant.

#### `coach`

Currently surfaced only on the Coaching program detail page (US-observed), but modelled as a standalone collection so the team roster can be reused, filtered, and queried independently.

**Key fields:**
- `name` (string, **not** localized — proper names don't translate)
- `slug` (string, not localized)
- `title` (localized) — e.g. "Senior Coach"
- `bio` (localized rich text)
- `photo` (media, not localized)
- `specializations` (relation, many-to-many → `tag`) — reused taxonomy
- `timezone` (string, not localized) — for scheduling
- `programs` (relation, many-to-many → `program`) — inverse of `program.coaches`

#### `testimonial`

**Key fields:**
- `quote` (localized text)
- `attribution_name` (string, not localized — names don't translate)
- `attribution_title` (localized) — e.g. "CEO" / "Geschäftsführer"
- `attribution_location` (localized, optional)
- `portrait` (media, not localized)
- `program` (relation, many-to-one → `program`, optional) — which program this testimonial is about
- `featured` (boolean) — for homepage carousel curation

**Rationale:** Testimonials appear to be genuine per-region feedback; treating them as a shared collection with localized fields means an `en` testimonial can be marked "do not translate" (stays in original language) or be translated for use in other locales.

#### `article`, `resource`, `center`, `expert-opinion`, `legal-content`

Standard structured collections, documented inline in the schema files. See [`strapi/src/api/`](strapi/src/api/).

#### `global-settings` (Single Type, **not localized**)

The deliberate exception to i18n. One global instance for the whole platform.

**Key fields:**
- `brand_statistic_main` — "94%" + descriptor text
- `brand_statistic_secondary` — "3.5M graduates" + descriptor text
- `brand_colours` (component, repeatable)
- `default_og_image` (media)
- `wistia_account_id` (string)
- `ec_api_base_url` (string)
- `algolia_app_id`, `algolia_search_key` (string)
- `vanto_group` (component, `shared.vanto-credibility`) — Vanto Group credibility signal (Forbes 2025, etc.)

**Rationale:** These are brand constants. The 94% statistic appeared identically across all six inspected sites. Storing it once removes the risk of any contributor (reviewer, regional editor, machine translator) accidentally desyncing it.

#### `site-navigation` (Single Type, localized)

Header and footer structure, language-switcher labels, per-locale nav variations. One entry per locale.

---

## 4. Relationships (overview)

```
program ──┬─< testimonials (M:N)
          ├─< coaches (M:N, mainly coaching)
          ├─< related_programs (M:N self)
          ├─> lead_form_config (M:1, optional)
          └─> additional_blocks (dynamic zone)

page ────┬─> parent (M:1 self, optional)
          └─> blocks (dynamic zone)

coach ───┬─< programs (M:N inverse)
          └─< specializations (M:N → tag)

testimonial ─> program (M:1, optional)

article ─┬─> author (M:1 → person, future)
          └─< categories (M:N → tag, optional)

center ──> region (string enum, not relational — keeps simple)

global-settings ── (no relations)

site-navigation ──> page / program (polymorphic-like via shared.link component)
```

---

## 5. Editorial Workflow

The workflow is built around the way Landmark already produces content: a global editorial team authors English, the existing translation team (mixed staff + contractors) reviews translations per locale, and legal review runs as a separate gated track per market. The platform does not assume a dedicated regional editor exists in every market; it makes that role optional and addable per country.

**Default content flow:**
1. Global editor authors the EN entry in Strapi (Content Manager → entry, locale = `en`).
2. Editor triggers **Translate from English → locales** action. Machine translation (DeepL / OpenAI / Google — pluggable per content type) populates the localized fields on every other locale variant as drafts with status `mt-draft`.
3. Translation reviewers (scoped to one or more locales) see the new `mt-draft` entries in their queue, review against the EN source, edit as needed, mark `reviewed`, and publish.
4. ISR re-renders the affected pages within ~60 seconds.

**When the EN source changes after locale variants exist**, the affected locale entries auto-flag as `stale` so reviewers can decide whether to re-translate, manually patch, or accept-as-is. The diff against the EN source is surfaced in the admin.

**Roles** (Strapi RBAC):
- `Super Admin` — NOI + Landmark global ops
- `Global Editor` — authors and publishes EN source content across all types; triggers auto-translation
- `Translation Reviewer (per locale)` — read all, write + publish only on localized fields of their assigned locales; cannot create new content. Multiple reviewers per locale supported.
- `Legal Reviewer (per locale)` — read-write + publish only on `legal-content` for their locale
- `Regional Editor (optional, per country)` — full edit + publish on their locale, including the ability to author independently of EN source. Provisioned only for markets that justify a dedicated editorial seat.
- `Read-only Reviewer` — view + comment; stakeholder review and brand QA

**Draft & Publish** is enabled on every collection except `global-settings` (which has no draft state — changes are immediate, treated as platform config not editorial content). Strapi v5's per-locale draft & publish underpins the review workflow — each locale variant has its own draft/published lifecycle independent of EN.

**Preview** is wired via Strapi's Preview plugin pointing at the Next.js preview route, with draft mode toggleable per content type. Reviewers can preview the translated draft against the live EN page side-by-side before publishing.

---

## 6. External System Boundaries

| External system | What Strapi stores | What lives in the external system | Integration |
|---|---|---|---|
| **EC** (scheduling / enrollment) | `program.ec_program_id`, `program.duration_text` | Live schedules, available sessions, enrollment, payment | Next.js fetches schedules from EC API at render time (ISR + on-demand revalidation on EC webhook) |
| **Wistia** | `program.intro_video.wistia_id` | Video files, thumbnails, captions | Frontend Wistia embed using ID |
| **GrowthBook** | Block-level `experiment_key` field on dynamic-zone components (optional) | Experiment definitions, variant assignment, results | Edge middleware reads experiment key from rendered block and serves variant |
| **Algolia / Meilisearch** | Source of truth (Strapi → search index sync via webhook) | Search index, query API | Webhook on publish/unpublish/delete updates the index |
| **LandmarkConnect** | Footer link only | Community platform | No content sync; external link |
| **Vanto Group** | Credibility signal in `global-settings` | Vanto's own site | Reference only |

---

## 7. Open Questions for Landmark

The following decisions need Landmark stakeholder input before schemas freeze. Tracking them here rather than guessing in the schema:

1. **Locale slug strategy.** Do we want translated URL paths (`/programs` → `/programas` for `es-MX`) or English slugs across all locales for SEO continuity? *Default in this draft: localized slugs are supported but the migration default is to preserve existing per-region URLs to protect SEO.*
2. **Coach roster scope.** Is the Coach roster US-only, or does each region have its own coaching team? *Currently modelled as locale-aware, expecting per-region coach lists.*
3. **Pricing surface.** Coaching shows pricing publicly (US: $3,400). Do we want pricing on the model for other programs even if not currently displayed, or strictly the coaching exception? *Currently modelled as an optional component on `program`, not coaching-specific.*
4. **Vanto Group treatment.** Single credibility callout in `global-settings`, or a full sub-section that warrants its own pages? *Currently the former; if Vanto needs its own landing pages, those are just `page` entries with appropriate blocks.*
5. **Article authorship.** Do we need a `person` collection for article authors, leadership bios, and faculty? *Deferred; not in v0.1. Author shown as plain string until needed.*
6. **Event content type.** Does Landmark want a CMS-managed Event type for non-EC events (introductions, special seminars), or is EC the system of record for *everything* scheduled? *Currently deferred — assuming EC owns all scheduling.*
7. **Region-aware content visibility.** Some content should only show in specific regions (e.g. AU-specific event, KR-specific offering). Handled today by per-locale entries; do we also need a "visible in regions" multi-select for cross-locale content? *Currently no; revisit if a use case appears.*

---

## 8. What This Document Doesn't Cover (Yet)

- **Migration mapping per source CMS** — separate deliverable, once Phase 1 content audit completes
- **Editorial component-library visual designs** — Figma deliverable, frontend dev workstream
- **Schedule-widget integration spec for EC** — separate technical spec, requires EC API documentation from Landmark
- **A/B testing block-level instrumentation pattern** — defined when GrowthBook is wired
- **Search indexing field selection** — defined when Algolia/Meilisearch is wired

See [block-catalog.md](block-catalog.md) for the editorial block specifications.
