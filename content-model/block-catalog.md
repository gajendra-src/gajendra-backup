# Block Catalog

**Version:** 0.1
**Date:** 2026-05-28

This is the editorial block library. Every block listed here is something an editor can place into a Page's dynamic zone (or a Program's `additional_blocks` zone). Editors **do not** create blocks; they select from this catalogue. New blocks require schema change + frontend component + design review — they are not editor-self-serve.

Each block entry covers:
- **Purpose** — when an editor should reach for this block
- **Fields** — what the editor fills in
- **Variants** — internal styling options (driven by enum fields, not freeform CSS)
- **Usage rules** — placement, frequency, common pitfalls
- **Source pattern** — which inspected site(s) this block models

The schema for each block lives at [`strapi/src/components/blocks/{name}.json`](strapi/src/components/blocks/).

---

## Index

| Block | Strapi component | Use case |
|---|---|---|
| [Hero](#hero) | `blocks.hero` | First above-the-fold block on landing pages |
| [Stat Callout](#stat-callout) | `blocks.stat-callout` | Social proof figure (94% etc.) |
| [Value Pillars](#value-pillars) | `blocks.value-pillars` | 3-column value-prop block |
| [Program Grid](#program-grid) | `blocks.program-grid` | Card grid of selected programs |
| [Testimonial Carousel](#testimonial-carousel) | `blocks.testimonial-carousel` | Rotatable testimonial cards |
| [Video Embed](#video-embed) | `blocks.video-embed` | Single Wistia video, optional caption |
| [CTA Group](#cta-group) | `blocks.cta-group` | 1–3 action buttons in a row |
| [Lead Form](#lead-form) | `blocks.lead-form` | Embedded lead-capture form |
| [Two-Column](#two-column) | `blocks.two-column` | Image/video on one side, text on the other |
| [Coach Grid](#coach-grid) | `blocks.coach-grid` | Selected coach roster cards |
| [Course Details](#course-details) | `blocks.course-details` | Logistics (duration, schedule text, what to bring) |
| [Related Links](#related-links) | `blocks.related-links` | Curated cross-links block |
| [Rich Text](#rich-text) | `blocks.rich-text` | Long-form prose with constrained styling |
| [Schedule Widget](#schedule-widget) | `blocks.schedule-widget` | EC-backed live schedule for a program |
| [FAQ Accordion](#faq-accordion) | `blocks.faq-accordion` | Q&A list, collapsible |
| [Expert Opinions](#expert-opinions) | `blocks.expert-opinions` | Third-party expert quotes (observed on DE) |

---

## Hero

`blocks.hero`

**Purpose.** The first block on a landing page, sets positioning and primary CTA. Every page should have exactly one hero block, placed first.

**Fields.**
- `headline` — string, required, max 120 chars
- `subheading` — text, optional, max 280 chars
- `image` — media (image), required
- `image_focal_point` — enum: `center | top | bottom | left | right` (for responsive cropping)
- `primary_cta` — `shared.link`, optional
- `secondary_cta` — `shared.link`, optional
- `variant` — enum: `default | video-bg | left-aligned | minimal`
- `eyebrow` — string, optional, max 40 chars (small label above headline)

**Variants.**
- `default` — centered, image background, gradient overlay
- `video-bg` — full-bleed Wistia video background; `image` field used as poster
- `left-aligned` — text left, image right, used on About-style pages
- `minimal` — text-only, no image, used on legal/utility pages

**Usage rules.**
- One hero per page, always the first block in the zone.
- Headline must work without subheading (subheading is enhancement, not load-bearing).
- Don't restate the page title in the headline.

**Source pattern.** All 6 inspected homepages.

---

## Stat Callout

`blocks.stat-callout`

**Purpose.** Single-figure social proof.

**Fields.**
- `figure` — string, required, max 12 chars (e.g. "94%", "3.5M+")
- `description` — text, required, max 200 chars
- `icon` — media (image), optional
- `source_note` — string, optional, max 120 chars (e.g. "Independent participant survey, 2024")
- `link_to_source` — `shared.link`, optional
- `pull_from_global` — boolean, default false. If true, `figure` and `description` are ignored and the values come from `global-settings.brand_statistic_main` or `_secondary` (chosen via `global_key` enum).
- `global_key` — enum: `main | secondary`, only when `pull_from_global` is true

**Usage rules.**
- For the 94% and 3.5M graduates figures, set `pull_from_global: true` and pick the key. **Never** type the value into the block — it should desync nowhere.
- For one-off regional stats (e.g. "10,000 graduates in Kenya"), use the inline `figure` field.

**Source pattern.** 94% stat across all 6 inspected homepages.

---

## Value Pillars

`blocks.value-pillars`

**Purpose.** The 3-column "Global Leader / Methodology / Individualized Impact" block that appears on every homepage.

**Fields.**
- `heading` — string, optional, max 100 chars
- `pillars` — repeatable component `shared.pillar`, exactly 3 entries
  - `pillar.icon` — media, required
  - `pillar.heading` — string, required, max 60 chars
  - `pillar.description` — text, required, max 240 chars
  - `pillar.link` — `shared.link`, optional

**Usage rules.**
- Always 3 pillars. The schema constrains min/max to 3.
- Order matters and is editorially chosen; default order is Global Leader → Methodology → Individualized Impact.
- If a region wants 4+ pillars, that's a different block (not yet defined) — flag to architects rather than overload this one.

**Source pattern.** 3-pillar block on all 6 inspected homepages.

---

## Program Grid

`blocks.program-grid`

**Purpose.** Curated grid (or vertical list) of program cards.

**Fields.**
- `heading` — string, optional, max 100 chars
- `intro` — text, optional, max 280 chars
- `programs` — relation, many-to-many → `program`, min 2 max 12, ordered
- `layout` — enum: `grid-3 | grid-2 | list`
- `show_descriptions` — boolean, default true
- `show_cta_per_card` — boolean, default true

**Usage rules.**
- Card image, title, and short description come from the related `program` entry — editors don't re-author them here. To change card copy, edit the program.
- BR site used vertical `list` layout; US/DE used `grid-3`. The layout enum supports both without a separate block.

**Source pattern.** Advanced Programs grid on all 6 inspected homepages.

---

## Testimonial Carousel

`blocks.testimonial-carousel`

**Purpose.** Rotatable testimonial cards.

**Fields.**
- `heading` — string, optional
- `selection_mode` — enum: `manual | auto-by-program | auto-featured`
- `testimonials` — relation, many-to-many → `testimonial`, used when `selection_mode: manual`
- `filter_by_program` — relation, many-to-one → `program`, used when `selection_mode: auto-by-program`
- `max_items` — integer, default 6, min 1 max 20
- `autoplay` — boolean, default true
- `autoplay_interval_ms` — integer, default 6000

**Usage rules.**
- Prefer `auto-by-program` for program detail pages — it pulls testimonials linked to that program without manual maintenance.
- Use `auto-featured` for homepage — pulls testimonials marked `featured: true`.
- Reserve `manual` for one-off curated surfaces.

**Source pattern.** Testimonial carousels observed on US, DE, KR. Static grid on BR — `autoplay: false` covers that case.

---

## Video Embed

`blocks.video-embed`

**Purpose.** Single Wistia video, used inline on program pages and landing pages.

**Fields.**
- `video` — `shared.wistia-video`, required
- `caption` — text, optional
- `aspect_ratio` — enum: `16:9 | 4:3 | 1:1`, default `16:9`
- `transcript` — rich text, optional (accessibility)

**Usage rules.**
- Transcript is recommended for accessibility, especially in regions with stricter compliance (EU).
- For full-bleed video backgrounds, use `blocks.hero` with `variant: video-bg` instead.

**Source pattern.** Wistia embeds observed across program detail pages.

---

## CTA Group

`blocks.cta-group`

**Purpose.** 1–3 prominent action buttons in a row.

**Fields.**
- `heading` — string, optional, max 100 chars
- `subheading` — text, optional, max 240 chars
- `ctas` — repeatable component `shared.cta-button`, min 1 max 3
- `background_style` — enum: `default | accent | muted | image`
- `background_image` — media, only when `background_style: image`

**Usage rules.**
- Don't use as a duplicate of the hero CTA — this is for mid-page or end-of-page action.

**Source pattern.** CTA groups observed on program detail pages (Schedule / Register / Free Introduction).

---

## Lead Form

`blocks.lead-form`

**Purpose.** Embedded lead-capture form.

**Fields.**
- `heading` — string, required, max 100 chars
- `subheading` — text, optional, max 280 chars
- `form_config` — relation, many-to-one → `lead-form-config`, required
- `success_message` — rich text, required
- `consent_text` — rich text, required (GDPR/privacy consent copy — locale-sensitive)
- `submit_destination` — enum: `default-esp | hubspot | marketo | webhook` (default-esp is the future-state ESP TBD)

**Usage rules.**
- Consent text must be reviewed by regional legal — block won't publish without it.
- For Coaching, the linked `form_config` adds a Timezone field; default form_config is name/email/phone/interests.

**Source pattern.** Lead capture observed on every program detail page.

---

## Two-Column

`blocks.two-column`

**Purpose.** "How It Works"-style explainer with media on one side and text on the other.

**Fields.**
- `media_position` — enum: `left | right`
- `media` — `shared.media` (image or Wistia video), required
- `heading` — string, required, max 120 chars
- `body` — rich text, required
- `cta` — `shared.link`, optional
- `background_style` — enum: `default | muted`

**Usage rules.**
- Alternate `media_position` if using multiple two-column blocks in sequence to create visual rhythm.

**Source pattern.** Observed on Forum detail pages.

---

## Coach Grid

`blocks.coach-grid`

**Purpose.** Display selected coaches.

**Fields.**
- `heading` — string, optional
- `intro` — text, optional
- `selection_mode` — enum: `manual | by-specialization | all-active`
- `coaches` — relation, many-to-many → `coach`, used when `selection_mode: manual`
- `specialization` — relation, many-to-one → `tag`, used when `selection_mode: by-specialization`
- `max_items` — integer, default 12

**Usage rules.**
- Currently used only on the Coaching program detail page. Available for any future team-roster surface.

**Source pattern.** US Coaching page.

---

## Course Details

`blocks.course-details`

**Purpose.** Structured logistics: duration, daily schedule prose, what to bring, prerequisites.

**Fields.**
- `heading` — string, default "Course Details"
- `duration_text` — string, required (e.g. "3 days, 9am–10pm + 1 evening")
- `daily_schedule` — repeatable component `shared.schedule-day`, optional
- `prerequisites` — rich text, optional
- `what_to_bring` — rich text, optional
- `language_of_instruction` — string, optional

**Usage rules.**
- This is *static* descriptive content. For live, bookable session dates use `blocks.schedule-widget` which pulls from EC.

**Source pattern.** Forum detail pages.

---

## Related Links

`blocks.related-links`

**Purpose.** Curated cross-link surface.

**Fields.**
- `heading` — string, required
- `display_mode` — enum: `cards | bullets | inline-pills`
- `links` — repeatable component `shared.link-card`, min 2 max 8

**Source pattern.** "Hear What People Say" / "Advanced Programs" teasers in Forum detail footers.

---

## Rich Text

`blocks.rich-text`

**Purpose.** Long-form prose with the standard editorial style set.

**Fields.**
- `body` — rich text, required (Strapi Blocks rich text)
- `width` — enum: `narrow | default | wide`
- `align` — enum: `left | center`

**Usage rules.**
- Reach for this only when none of the structured blocks fit. If you find yourself reaching for it often on the same kind of page, that's a signal we're missing a block — flag to architects.
- No inline images allowed via the rich-text body (images go through media blocks). Inline links and basic formatting only.

---

## Schedule Widget

`blocks.schedule-widget`

**Purpose.** Live schedule of upcoming sessions for a program, sourced from the EC system.

**Fields.**
- `program` — relation, many-to-one → `program`, required (the program's `ec_program_id` is used to query EC)
- `heading` — string, default "Upcoming Sessions"
- `max_results` — integer, default 10
- `region_filter` — string enum (region codes), optional — defaults to the locale's region
- `empty_state_message` — rich text, required (shown when no sessions available)

**Usage rules.**
- This block does **not** cache schedule data in Strapi. Frontend fetches from EC at render time (ISR) with on-demand revalidation via EC webhook.

**Source pattern.** "Schedule & Register" surfaces across all sites (driven externally).

---

## FAQ Accordion

`blocks.faq-accordion`

**Purpose.** Collapsible Q&A list.

**Fields.**
- `heading` — string, optional
- `items` — repeatable component `shared.faq-item`, min 1
  - `faq-item.question` — string, required
  - `faq-item.answer` — rich text, required

**Usage rules.**
- Mark each FAQ item for structured-data inclusion (`include_in_schema_org` boolean) to power Google's FAQ rich result where appropriate.

**Source pattern.** Not heavily observed in the inspection but a standard need; included for landing pages and About sub-pages.

---

## Expert Opinions

`blocks.expert-opinions`

**Purpose.** Third-party expert quotes for credibility, observed on DE Forum page.

**Fields.**
- `heading` — string, default "Expert Opinions"
- `intro` — text, optional
- `experts` — relation, many-to-many → `expert-opinion`, min 1

**Usage rules.**
- Modelled globally even though currently used only on DE — the unified content model has to accommodate the union of regional needs, and other regions may adopt this pattern.

**Source pattern.** DE Forum detail page.

---

## Shared Components (used inside blocks)

These are reusable components composed into the blocks above, not placeable independently in a dynamic zone. Schemas live at [`strapi/src/components/shared/`](strapi/src/components/shared/).

- `shared.seo` — meta title, description, OG image, canonical, robots
- `shared.link` — label + URL (internal page/program relation or external URL) + open-in-new-tab
- `shared.cta-button` — link + visual style (primary/secondary/tertiary/text)
- `shared.media` — image or Wistia video, with caption/alt
- `shared.wistia-video` — Wistia ID + poster image override
- `shared.pillar` — used inside `blocks.value-pillars`
- `shared.outcome` — used inside `program.outcomes`
- `shared.pricing` — currency, amount, period, fine print
- `shared.schedule-day` — used inside `blocks.course-details`
- `shared.faq-item` — used inside `blocks.faq-accordion`
- `shared.link-card` — used inside `blocks.related-links`
- `shared.vanto-credibility` — used inside `global-settings`

---

## Adding a New Block

Adding a block is a coordinated change, not an editor-self-serve action. The process:

1. **Propose** — written rationale (what editorial need isn't met by an existing block?)
2. **Design** — Figma spec from design team
3. **Schema** — new file in `strapi/src/components/blocks/`
4. **Frontend** — Next.js component implementation
5. **Add to allowed dynamic zones** — update `page` and/or `program` schemas
6. **Add to this catalogue** — this document
7. **Update editor training** — release-note + screenshot for editors

The 6-step gate is deliberate friction. The cost of an editor having to ask "why isn't this block here?" once a quarter is much lower than the cost of editors composing inconsistent layouts from 30+ blocks they don't understand.
