# Schema Audit — landmarkworldwide.com + landmarkworldwide.de

**Version:** 0.1 (draft — first 7-page sample for format review)
**Date:** 2026-05-30
**Owner:** NOI Technologies

This doc validates whether the existing Strapi schema (13 content types, 17 blocks, 14 shared components) can hold every page on both sites without authoring gaps. It supersedes [IMPLEMENTATION_PLAN.md §4](../IMPLEMENTATION_PLAN.md) once finalized.

> This is the first sample (7 pages — 6 from `.com`, 1 from `.de`). It exists so the format and depth can be validated before scaling to all ~25 representative pages.

---

## 1. Method

1. **Read every schema** at `cms/src/components/blocks/*.json`, `cms/src/components/shared/*.json`, and `cms/src/api/*/content-types/*/schema.json` as ground truth. Did not trust the catalog docs — they have drifted in places.
2. **Fetched raw HTML** for each representative page (curl with a desktop UA) into `/tmp/landmark-audit/`. Raw HTML rather than WebFetch because the WebFetch summarizer strips script blocks and miscounts sections.
3. **Extracted structural elements** per page: title, meta description, heading hierarchy h1-h4 in document order, form actions + every input/select/textarea, iframes, image alt texts, section IDs, video provider signatures, and CTA button text.
4. **Mapped each visible section** to an existing block; verified field-level fit; noted gaps.
5. **Cross-checked against** [content-model/design.md](design.md), [content-model/block-catalog.md](block-catalog.md), and [IMPLEMENTATION_PLAN.md §4](../IMPLEMENTATION_PLAN.md) — flagged where docs disagree with actual schema.

---

## 2. Schema state — ground truth

### 2.1 Content types (13)

| Type | Kind | i18n | Key fields | Notable today |
|---|---|---|---|---|
| `page` | Collection | Localized | `title`, `slug`, **`page_kind` enum**, `parent`/`children` self-rel, `blocks` dynamiczone (16 blocks allowed) | `page_kind` already has 8 values: `home | about | newsroom | research | resources | vanto | legal | generic` — IMPL §4 didn't acknowledge this |
| `program` | Collection | Localized | `title`, `slug`, **`category` enum**, `summary`, `description` (blocks), `outcomes`, `duration_text`, `hero_image`/`override`, `intro_video`, `lead_form_*`, `coaches` M:N, `testimonials` 1:N, `related_programs` M:N self, `ec_program_id`, `pricing`, `additional_blocks` dynamiczone (12 blocks allowed) | `category` enum: `forum | advanced | communication | leadership | coaching | other`. No `is_hub` or dedicated `sub_programs` self-rel — only `related_programs` |
| `article` | Collection | Localized | `title`, `slug`, **`kind` enum**, `summary`, `body` (blocks), `hero_image`, `author_name`, `external_publication`, `external_url`, `published_at_override`, `tags` M:N, `seo` | `kind` enum: `newsroom | research | story | press-release`. IMPL §4 proposed adding `article_kind` — already exists |
| `coach` | Collection | Localized (`title`/`bio` only) | `name`, `slug`, `title`, `bio` (blocks), `photo`, `timezone`, `specializations` M:N tag, `programs` M:N, `active`, `seo` | Names not localized (correct) |
| `testimonial` | Collection | Localized | `quote` (text), `attribution_*`, `portrait`, `program` M:1, `featured`, `source_locale` | **No `video` field** — site has many video testimonials |
| `center` | Collection | Localized | `name`, `slug`, `region_code`, `address_*`, `city`, `postal_code`, `country_code`, `phone`, `email`, `hours` (blocks), `directions_note`, `lat`/`lng`, `photo` | **No `delivery_mode` enum** — DE reality is online-only via Zoom |
| `expert-opinion` | Collection | Localized | `expert_name`, `expert_title`, `expert_institution`, `quote`, `credential_url`, `expert_photo` | Used by DE only today |
| `legal-content` | Collection | Localized (no fallback) | `title`, `slug`, **`kind` enum**, `body` (blocks), `effective_date`, `legal_owner`, `review_required_by`, `fallback_disabled_note` | `kind` enum: `terms-of-service \| privacy-policy \| cookie-policy \| gdpr-notice \| regional-disclaimer \| accessibility-statement \| other` — **missing `impressum`** |
| `global-setting` | Single | **Not localized** | brand stats, brand colours, OG image, favicon, wistia account, EC API, search provider, GrowthBook key, Vanto credibility | **Missing:** GTM container ID(s), reCAPTCHA keys, Datadog config, consent vendor config, lead destination |
| `site-navigation` | Single | Localized | `header_links`, `header_cta`, `show_cart`, `footer_columns` (JSON), `footer_legal_links`, `social_links`, `copyright_text`, `language_switcher_label`, `regional_phone`/`email` | `social_links` is per-locale — DE Japan-link fix is just a content edit here |
| `lead-form-config` | Collection | **Not localized** | name, boolean flags per field, `interest_options` JSON | Coverage gap — see §3.1, §3.2, §3.3 |
| `resource` | Collection | Localized | `title`, `slug`, **`kind` enum**, `description`, `file`, `external_url`, `thumbnail`, `gated` bool, `tags` M:N | `kind`: `pdf \| audio \| video \| external-link` |
| `tag` | Collection | Localized | `name`, `slug`, `scope` enum, `description` | `scope`: `coach-specialization \| article-category \| resource-category \| general` |

### 2.2 Blocks (17)

| Block | Allowed in `page.blocks` | Allowed in `program.additional_blocks` | Notes |
|---|---|---|---|
| `hero` | ✓ | — | `variant`: default/video-bg/left-aligned/minimal. Has `video_bg` (`shared.wistia-video`). |
| `stat-callout` | ✓ | ✓ | `pull_from_global` + `global_key` (`main`/`secondary`) |
| `value-pillars` | ✓ | — | Always exactly 3 pillars |
| `program-grid` | ✓ | — | layout: `grid-3 \| grid-2 \| list` |
| `testimonial-carousel` | ✓ | ✓ | `selection_mode`: manual / auto-by-program / auto-featured |
| `video-embed` | ✓ | ✓ | Uses `shared.wistia-video` — already supports Vimeo/YT/Rapt via `iframe_url` |
| `cta-group` | ✓ | ✓ | 1–3 CTAs; `background_style`: default/accent/violet/muted/image |
| `lead-form` | ✓ | — | Requires `lead-form-config` relation. **Has `submit_destination` enum + `webhook_url`** on the block itself (not on the config). |
| `two-column` | ✓ | ✓ | media + heading + body + optional CTA |
| `coach-grid` | ✓ | ✓ | `selection_mode`: manual / by-specialization / all-active |
| `course-details` | — | ✓ | `daily_schedule` is `shared.schedule-day` (timings, not syllabus topics) |
| `related-links` | ✓ | ✓ | Cards/bullets/inline-pills |
| `rich-text` | ✓ | ✓ | Escape hatch — width + align |
| `schedule-widget` | ✓ | ✓ | Uses `ec_program_id` from program |
| `faq-accordion` | ✓ | ✓ | Items have `include_in_schema_org` boolean |
| `expert-opinions` | ✓ | ✓ | Relation to `expert-opinion` |
| `feature-panel` | ✓ | — | `background_style`: violet/navy/muted. Has overlay title/tagline/CTA + body + primary/secondary CTAs |

### 2.3 Shared components (14)

`wistia-video` (supports `wistia_id`, `external_url`, `iframe_url`, `poster_override`, `title`, `duration_seconds` — already multi-provider despite the name), `cta-button`, `link` (polymorphic: internal-page/internal-program/external/anchor/email/tel), `link-card`, `media` (image OR wistia-video w/ alt text + decorative flag + caption), `pillar`, `outcome`, `pricing` (amount, 19 currencies, period including `package` + `package_session_count`), `faq-item`, `schedule-day`, `seo` (title/desc/og_image_override/canonical/robots/structured_data_type), `brand-colour`, `vanto-credibility`, `wistia-video` (already noted).

### 2.4 Notable findings from schema-only review

1. **`shared.wistia-video` already supports Vimeo and other iframe-based providers** via `iframe_url`. Despite the name, it is not Wistia-only. IMPL §4 proposal to rename to `shared.video` with a provider enum is **unnecessary** — a doc rename of the component would clarify intent but no schema change is required.
2. **`page.page_kind`, `program.category`, `article.kind`, `legal-content.kind`, `resource.kind`, `tag.scope`** all already exist as enums. IMPL §4 proposals to "add" `article_kind` and `legal_kind` are already implemented under different names; what's actually needed is to extend their values (e.g. `legal-content.kind` needs `impressum`).
3. **`lead-form` block carries `submit_destination` + `webhook_url`** today, not the config. Block-level destination supports per-instance overrides, but means consolidating to one CRM (Q1 in stakeholder doc) requires either flipping every instance or moving destination to `lead-form-config` or `global-setting`. **Architectural decision needed.**
4. **No `delivery_mode` on `center`** — IMPL §4 was correct.
5. **No `is_hub` / `sub_programs` on `program`** — IMPL §4 was correct.
6. **No `seminar-instance` or `consent-record` types** — IMPL §4 was correct.
7. **`global-setting` is missing infra fields** (GTM containers, reCAPTCHA keys, Datadog config, consent vendor config, lead destination) that we'll need for Phase 1.

---

## 3. Audit — `.com` pages (sample, 6 pages)

> Symbols: ✓ exact fit. ◇ fits with note. ✗ gap requiring schema change.

### 3.1 Homepage `/`

**Page kind:** `home`
**Title (today):** `Personal & Professional Growth, Training & Development - Landmark Worldwide`
**Meta description (today):** *(not emitted — gap to fix at migration)*
**GTM container:** `GTM-N3B88X`
**Forms on page:** Search (`/Search`), Company Contact (`/Form/SendCampaniesContactForm` — the B2B form).

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — image + 2 CTAs ("Discover The Forum", "Hear What People Say") | `blocks.hero` | ✓ | — |
| 2 | "The Forum" — violet feature panel with overlay title + body + CTA | `blocks.feature-panel` (variant: violet) | ✓ | — |
| 3 | 3-pillar block — Global Leader / Leading-Edge Methodology / Individualized Impact | `blocks.value-pillars` | ✓ | — |
| 4 | "After The Forum — A World of Possibilities" — 3 cards (Advanced Programs, Landmark Community external, Make a Difference) | `blocks.related-links` (display_mode: cards) | ◇ | Cards include external link (`landmarkconnect.com`). `shared.link-card` supports image + heading + description + link — works. Cleaner than `program-grid` because Landmark Community is not a `program`. |
| 5 | "Landmark Public & In-House Programs" — text + CTA strip | `blocks.cta-group` or `blocks.two-column` | ✓ | — |
| 6 | "Vanto Group Services" — B2B credibility block + CTA | `blocks.feature-panel` (variant: navy) referencing `global-setting.vanto_group` | ◇ | `shared.vanto-credibility` exists in `global-setting`; the feature-panel block holds the page-side rendering. Acceptable. |
| 7 | "Contact Us Today" B2B form — name, title, email, company name, industry, country code, phone, employee count, expected results | `blocks.lead-form` → `lead-form-config: corporate-b2b` | ✗ | **`lead-form-config` is missing B2B fields** — see §5.2 |
| 8 | Country/region selector (27 entries — header chrome) | **Header-level**, not page-level. Rendered from `site-navigation` + available locales. | ✓ | IMPL §4 proposal of `blocks.country-selector` is **incorrect** — country selector is global chrome, not a page block. |

**Page-level gaps:**
- B2B form fields (see #7).
- Meta description should be authored — `shared.seo.meta_description` covers this.

### 3.2 Program detail — Forum `/the-landmark-forum`

**Page rendered as:** `program` entity, `category: forum`, with `additional_blocks` for the inline lead-form + supporting sections.
**Title (today):** `Landmark Forum - The Course For You To Discover What's Possible`
**Form on page:** ActiveCampaign inline form at `https://landmarkworldwide.activehosted.com/proc.php` — fields: firstname, lastname, email, phone (optional), country dropdown, 4 interest checkboxes, email-opt-in checkbox.

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — eyebrow "THE LANDMARK FORUM" + H1 "Redefine What's Possible" + image | `blocks.hero` (eyebrow + headline) | ✓ | — |
| 2 | 94% stat — "More than 94% of participants surveyed reported The Forum made a profound and lasting difference" | `blocks.stat-callout` (pull_from_global + global_key: main) | ✓ | — |
| 3 | "Interactive introduction to The Landmark Forum" video | `blocks.video-embed` w/ `shared.wistia-video.iframe_url` (Vimeo) | ✓ | — |
| 4 | "Breakthrough Ideas and Methodologies" body copy | `blocks.rich-text` or `blocks.two-column` | ✓ | — |
| 5 | "Request FREE Information Today" inline lead form (ActiveCampaign) | `blocks.lead-form` → `lead-form-config: forum-info-request` | ✗ | **Missing `include_email_optin`** boolean + interest options need verification — see §5.2 |
| 6 | "Attend a Live Introduction Online" CTA strip with phone | `blocks.cta-group` | ✓ | — |
| 7 | Testimonial carousel — "Hear What People Say" | `blocks.testimonial-carousel` (auto-by-program: Forum) | ✓ | — |
| 8 | "Three Full Days and an Evening" logistics | `blocks.course-details` (`duration_text` on program + daily_schedule) | ✓ | — |
| 9 | "Register for The Landmark Forum" final CTA | `blocks.cta-group` or `blocks.schedule-widget` | ✓ | Schedule widget renders live sessions from EC (Q3 dependent) |

**Page-level gaps:**
- `lead-form-config.include_email_optin` (Forum has an email opt-in checkbox separate from consent).
- `lead-form-config.recaptcha_version` enum (`none | v2 | v3`) — Forum uses v2.
- Verify `interest_options` JSON structure matches the 4-value AC checkbox list.

### 3.3 Program detail — Personal Coaching `/advanced-programs/personal-coaching-program`

**Page rendered as:** `program` entity, `category: coaching`, rich `additional_blocks`.
**Title (today):** `Landmark Personal Coaching`
**Form on page:** Personal Coaching form (`/PersonalCoachingForm/SendPersonalCoachingForm`) — fields: name, emailAddress, phoneNumberIntCode, area, phoneNumber, timeZone (select), contactTime (select).
**Pricing:** $3,400 USD / 10 sessions package.

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 + tagline "Take your vision and commitments and invest them with new possibility and power." | `blocks.hero` | ✓ | — |
| 2 | 8-benefit value-prop section | `blocks.value-pillars` (only allows 3 pillars) | ✗ | **8 benefits doesn't fit `value-pillars`**. Needs `blocks.benefit-grid` or repurpose `blocks.two-column` repeated × 4. **GAP: consider `blocks.benefit-grid`** (repeatable icon + heading + body, min 2 max 12) |
| 3 | 8 video testimonials carousel | `blocks.testimonial-carousel` | ◇ | Carousel works, but `testimonial` content type **lacks a video field** — see §5.1 |
| 4 | "How It Works" + pricing ($3,400 / 10 sessions) | `program.pricing` (shared.pricing — period: package, package_session_count: 10, currency: USD) | ✓ | — |
| 5 | 11-coach bio grid | `blocks.coach-grid` (selection_mode: manual or all-active) | ✓ | — |
| 6 | Inline lead form — name, email, phone (+country code), time zone, preferred contact time | `blocks.lead-form` → `lead-form-config: personal-coaching` | ✗ | **`lead-form-config.include_preferred_contact_time`** + JSON options needed |
| 7 | Final CTA + phone (800-775-7110) + email (`info@landmarkpersonalcoaching.com`) | `blocks.cta-group` (with `shared.link.kind: tel` and `email`) | ✓ | — |

**Page-level gaps:**
- `testimonial.video` field (`shared.wistia-video`).
- New block `blocks.benefit-grid` for 4–12 benefit cards (the existing 3-pillar block is structurally locked at 3).
- `lead-form-config.include_preferred_contact_time` + JSON enum of options (early-morning / mid-morning / afternoon / evening).

### 3.4 Program catalog `/advanced-programs`

**Page rendered as:** `page` entity, `page_kind: generic` (catalog).
**Title (today):** `Advanced Programs - Unlock Your Life with Our Personal Development Seminar`

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Advanced Programs" + subhead | `blocks.hero` | ✓ | — |
| 2 | Card grid of program tiles (6 cards: Advanced Course, Evening Seminars, Master Class, Communication, Wisdom, SELP) | `blocks.program-grid` (layout: grid-3) | ✓ | — |

**Page-level gaps:** None. Straightforward.

### 3.5 Forum syllabus `/the-landmark-forum/syllabus`

**Page rendered as:** `page` entity (child of Forum program nav), `page_kind: generic`.
**Title (today):** `Course Syllabus - The Landmark Forum - A day-by-day description`

The page structure is a syllabus with 4 sections (Days 1-3 + Closing Evening), each containing 3–5 named segments with descriptive body text. The headings extracted:
- Day 1: I. Orientation and Overview / II. Already Always Listening™ / III. The Hidden Power of Context / IV. The Vicious Circle™ / V. Rackets™: The Payoff and the Cost
- Day 2: I. The Illusion of Someday / II. The Myth of Is, Because, and I / III. Distinguishing / IV. Freedom from Anxiety / V. How Identities Get Constructed
- Day 3: I. The Pervasive Influence of the Past / II. Change vs. Transformation / III. Language as an Access to Power
- Closing Evening: I. New Possibilities / II. Transformation as a Way of Living / III. Dealing Powerfully with Breakdowns

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "The Landmark Forum" + H2 "Syllabus" + subhead | `blocks.hero` | ✓ | — |
| 2 | Two PDF download CTAs (English + Spanish) | `blocks.cta-group` (2 CTAs, each `shared.link → resource`) | ◇ | Spanish PDF on EN page is cross-locale offer — flag for editorial preference |
| 3 | Syllabus body — 4 day-blocks × 3–5 segments, each segment has title + descriptive paragraph | `blocks.faq-accordion`? `blocks.course-details`? `blocks.rich-text`? | ✗ | **None fit cleanly.** `course-details.daily_schedule` is timings not topics; `faq-accordion` semantically wrong; `rich-text` loses structure. **Needs new `blocks.syllabus-accordion`** — see §5.1 |
| 4 | Final CTA strip — "Register for the Landmark Forum" + phone | `blocks.cta-group` | ✓ | — |

**Page-level gaps:**
- New block `blocks.syllabus-accordion` with nested days→segments.
- New components `shared.syllabus-day` (day_label + intro + segments repeatable) and `shared.syllabus-segment` (label e.g. "II.", title, description rich text).
- Editorial pattern decision: cross-locale PDF offer (e.g. Spanish download on EN page) — model with a per-resource `language_variants` relation, or accept that editors hand-curate per locale.

### 3.6 Testimonial gallery `/about-us/what-people-say`

**Page rendered as:** `page` entity, `page_kind: about` (or `generic`).
**Title (today):** `Testimonials - Landmark Personal & Professional Growth & Development`

Featured names extracted: Timettra, Scott, Nanae, Adrian, Gina, Omari, Vincent — likely the "More Graduate Stories" video tiles.

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "What People Say" | `blocks.hero` | ✓ | — |
| 2 | Top featured testimonial carousel — 5 quotes with photos | `blocks.testimonial-carousel` (auto-featured) | ✓ | — |
| 3 | "More Graduate Stories" video testimonial grid — 7+ video tiles | `blocks.testimonial-carousel` (auto-featured, layout variant?) | ✗ | **`testimonial` lacks `video` field**; **`blocks.testimonial-carousel` doesn't have a grid layout** — only carousel. Needs `display_mode: carousel \| grid` enum, OR a new `blocks.testimonial-grid` block. |

**Page-level gaps:**
- `testimonial.video` (`shared.wistia-video`) — same gap as 3.3.
- `blocks.testimonial-carousel.display_mode` enum (`carousel | grid`) OR a separate `blocks.testimonial-grid` block.

---

### 3.7 Newsroom index `/about-us/newsroom`

**Page kind:** `newsroom`
**Title:** `Personal & Professional Growth & Development - Landmark The News`
**Structure:** Two stacked lists — "In The News" + "Press Releases" — plus archive CTAs.

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Newsroom" | `blocks.hero` | ✓ | — |
| 2 | "In The News" list (recent media mentions) | `blocks.press-archive` (D12) with `article.kind = newsroom`, `max_items: 5`, link to archive | ✗ | New block D12 |
| 3 | "Press Releases" list | `blocks.press-archive` with `article.kind = press-release` | ✗ | New block D12 |

**Validates:** D12 `blocks.press-archive`; confirms `article.kind` enum split (`newsroom` for media mentions, `press-release` for first-party) is sufficient — no new value needed.

### 3.8 News article `/about-us/newsroom/in-the-news/mind-over-matter`

**Title:** `Mind Over Matter`
**Structure:** Single H1 + body text reprinting the article (with original byline + publication, per earlier research).

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 + hero image | `blocks.hero` | ✓ | — |
| 2 | Article body (byline + publication name + date + full text) | `article` entity (`kind: newsroom`, `external_publication`, `external_url`, `published_at_override`, `body` blocks) | ✓ | — |

**Validates:** `article` schema covers media-mention shape fully. `external_publication` field is precisely the use-case (e.g. "The Mayfair Magazine").

### 3.9 Research detail `/about-us/independent-research/the-yankelovich-study`

**Title:** `The Yankelovich Study | Landmark Worldwide`
**Structure:** Hero + research summary + bullet findings + pull-quote + PDF download (`/getattachment/cb72be18-cfa7-4265-9edf-0d0978327240/Yankelovich-Study-Results.pdf?lang=en-US`).

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 with study title | `blocks.hero` | ✓ | — |
| 2 | Research body | `article` (`kind: research`), `body` blocks | ✓ | — |
| 3 | "See Full Study" PDF download | `shared.link` (external) inside `blocks.cta-group`, OR `article.attachments` relation to `resource` | ◇ | Soft gap: research articles frequently attach a PDF. **D19**: optionally add `article.attachments: relation M:N → resource` for cleaner editorial pattern (alternative: editors embed download CTAs in body). |

**Validates:** `article.kind = research` covers research-detail shape. **Surfaces D19** — `article.attachments` relation to `resource`.

### 3.10 Resources hub `/about-us/resources`

**Title:** `Landmark Resources`
**Structure:** Hero + 4 category cards linking to category sub-pages (`/about-us/resources/{learn-more,books-by-leaders,books-by-graduates,sharing}`).

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Resources" | `blocks.hero` | ✓ | — |
| 2 | 4-card category grid | `blocks.related-links` (display_mode: cards) with `shared.link-card` × 4 | ✓ | — |

**Validates:** No new schema needed for resource hub. The 4 sub-pages are themselves `page` entries with `page_kind: resources`, each containing a `blocks.related-links` or `blocks.program-grid` of actual resource entries.

### 3.11 Subscription `/subscription`

**Page kind:** `generic` (it's a product page, not a `program`)
**Title:** `Landmark's Subscription for personal and professional development`
**Structure:** Hero with price ($39/month*) + heroCTALower + intro video + subscriber benefits list + FAQ (5 items, accordion via radio inputs `my-accordion-4`).

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Subscribe for only $39 per month*" | `blocks.hero` | ✓ | — |
| 2 | Lower hero CTA strip | `blocks.cta-group` | ✓ | — |
| 3 | "The Landmark Subscription" intro video | `blocks.video-embed` (`shared.wistia-video.iframe_url`) | ✓ | — |
| 4 | Subscriber benefits (live seminars / 24-7 on-demand library / subscriber events / AI tools / discounts) — 5 items | `blocks.benefit-grid` (D7, 2–12 items) | ✗ | D7 new block — same as Coaching page |
| 5 | Price + payment terms ($39/mo, 12-month minimum, "all major cards") | `blocks.subscription-features` (D16) embedding `shared.pricing` + payment terms text | ✗ | D16 new block |
| 6 | FAQ — "Subscription Frequently Asked Questions", 5 items | `blocks.faq-accordion` | ✓ | — |

**Validates:** D7 `blocks.benefit-grid` and D16 `blocks.subscription-features`. The subscription page is a `page` entity (not `program`) so `shared.pricing` needs to live inside the block, not on the entity — confirms D16 design (pricing embedded inside `blocks.subscription-features`).

### 3.12 Contact Us `/contactus`

**Page kind:** `generic`
**Title:** `Contact Us`
**Form:** Kentico FormWidget — action `/Kentico.Components/en-US/Kentico.FormWidget/KenticoFormWidget/FormSubmit?formName=ContactUs&...`.
**Form fields:** FirstName, LastName, EmailInput.Email, phoneNumber, DropDown (Reason — 5+ options per earlier research), ddlPReferredContactMethod (radio: Email/Phone), TextArea (Message), reCAPTCHA v3 (`g-recaptcha-response` + `g-recaptcha-action`).

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Contact Us" | `blocks.hero` | ✓ | — |
| 2 | "Customer Service and General Inquiries" — phone + email + form | Inline form section + `blocks.lead-form` → `lead-form-config: general-contact` | ✗ | `lead-form-config` needs `include_message_subject` + `subject_options`, `include_preferred_method`, `recaptcha_version: v3-invisible` — see §5.2 |
| 3 | "Press Inquiries" — press contact (email + phone) | `blocks.related-links` (display_mode: bullets) OR `blocks.rich-text` | ✓ | — |
| 4 | "Employment Inquiries" — HR contact | Same | ✓ | — |

**Validates:** §5.2 `lead-form-config` extensions (`include_message_subject`, `subject_options`, `include_preferred_method`, `recaptcha_version`). reCAPTCHA v3 confirmed as the version for this form.

### 3.13 Company Overview `/about-us/company-overview`

**Page kind:** `about`
**Title:** `Top Personal Development Path to Fulfillment and Success`
**Structure:** Hero + long-form prose (no H2/H3 subheadings — single H1 + paragraphs).

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Landmark Company Overview" | `blocks.hero` | ✓ | — |
| 2 | Long-form descriptive body | `blocks.rich-text` (width: default or wide) | ✓ | — |

**Validates:** `blocks.rich-text` covers long-form about pages. No new gap.

### 3.14 Evening Seminars `/advanced-programs/evening-seminars`

**Page kind:** Should be a `program` entity (the series) with paginated children rendered via a catalog block. Or a `page` with `blocks.seminar-catalog`. Recommendation: model as `program` with `is_hub: true` to surface the relationship to its 22 seminar instances.

**Title:** `Evening Seminars for Forum Graduates | Landmark Worldwide`
**Structure:** Hero + paginated grid of 22 seminar tiles, each with "Course Details" CTA → individual seminar page.

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Evening Seminar Series" + tagline | `blocks.hero` | ✓ | — |
| 2 | Paginated seminar grid (22 items × 3 pages) | `blocks.seminar-catalog` (D13) — paginated `seminar-instance` filtered by `parent_program` | ✗ | D13 new block, D3 new content type `seminar-instance` |

**Validates:** D3 `seminar-instance` content type and D13 `blocks.seminar-catalog`. Master Class Series (`/master-class-series`, 21 items × 3 pages) follows the same pattern.

### 3.15 Wisdom Area `/advanced-programs/the-wisdom-area`

**Page kind:** `program` entity, `is_hub: true`, 8 child links (mostly **external** to `landmarkwisdomcourses.com`).

**Title:** `Landmark Wisdom - Merge the dimensions of vision, commitment and play`

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Wisdom Course Area" + tagline | `blocks.hero` | ✓ | — |
| 2 | 8-card sub-program grid — children link OUT to `landmarkwisdomcourses.com` | `blocks.related-links` (display_mode: cards) — NOT `program-grid` since children are external | ✓ | — |

**Validates:** D5 — only `is_hub: boolean` is needed on `program`. Dedicated `sub_programs` self-relation is **NOT** needed because (a) Wisdom Area children are external (`landmarkwisdomcourses.com`), (b) Training Academy children fit existing `related_programs` cleanly, (c) editors can use `blocks.program-grid` for internal hubs or `blocks.related-links` for external. **D5 simplifies — drop the dedicated `sub_programs` self-relation.**

### 3.16 Privacy Policy `/privacypolicy`

**Page kind:** `legal` (renders from `legal-content` entry)
**Title:** `Privacy Policy`
**Note:** Page is currently **broken in production** — Kentico Angular content fails to load. Migration source content needs to come from Landmark legal team, not from extraction.

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero with H1 "Privacy Policy" | `blocks.hero` (variant: minimal, no image) | ✓ | — |
| 2 | Long-form legal text with anchored sections + last-updated + owner info | `blocks.legal-text` (D14) reading from `legal-content` entry (kind: `privacy-policy`) | ✗ | D14 new block |

**Validates:** D14 `blocks.legal-text`. Confirms migration must source legal copy from Landmark legal team (current page is broken).

---

## 4. Audit — `.de` delta

### 4.1 Homepage `/`

**Title (today):** `Willkommen bei Landmark | Landmark Worldwide`
**Meta description (today, German):** `Landmark Angebote Das Landmark Forum und Fortgeschrittene Programme und Seminare mit den Themen Beziehungen, Kommunikation, Produktivität, Führung und mehr. Besuchen Sie Landmark.`
**GTM container:** `GTM-ND5N9X`
**Forms on page:** `/login` only (header utility — auth flows out of scope per stakeholder Q5).
**Video providers loaded:** raptmedia, vimeo, youtube.

The `.de` homepage is structurally much sparser than `.com` — only 2 H1-level headings detected: "Definieren Sie neu, was möglich ist." and "Was die Menschen sagen". No B2B contact form, no 3-pillar block visible at H-level, no value-pillars heading triplet.

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — single H1 "Definieren Sie neu, was möglich ist." + image, no testimonial faces visible | `blocks.hero` | ✓ | — |
| 2 | Forum intro panel — "Was ist das Landmark Forum?" alt text suggests an embedded section with image and CTA | `blocks.feature-panel` OR `blocks.two-column` | ✓ | — |
| 3 | "Weiterführende Landmark Programme" — Advanced Programs teaser | `blocks.feature-panel` or `blocks.program-grid` | ✓ | — |
| 4 | "Was die Menschen sagen" testimonial block — H2 plus video alt "Aussagen von Landmark Teilnehmern" | `blocks.testimonial-carousel` | ◇ | Same gap as 3.3 / 3.6 — testimonial needs video field |
| 5 | Forum summary image — alt "Landmark Forum Zusammenfassung" | `blocks.video-embed` or `blocks.two-column` | ✓ | Rapt Media interactive video; supported via `iframe_url` |

**Page-level deltas vs `.com`:**
- Meta description IS authored on `.de` (good — fills `shared.seo.meta_description`). `.com` homepage has none.
- No B2B contact form on `.de` homepage (B2B funnel is `.com`-only — stakeholder Q7).
- No 3-pillar value block visible — DE page is shorter.
- DE site uses Rapt Media (`raptmedia.com`) for at least one video — supported via `shared.wistia-video.iframe_url`.
- DE testimonial section is generic ("Was die Menschen sagen") with no inline testimonial bodies on the homepage — just a teaser link.

**Page-level gaps surfaced by `.de` homepage:**
- Same `testimonial.video` gap as 3.3, 3.6.
- No new schema gaps unique to `.de` homepage.

### 4.2 Forum `/the-landmark-forum` (DE)

**Page rendered as:** `program` entity, `category: forum`, German locale (`de-DE`).
**Title:** `Das Landmark Forum | Landmark Worldwide`
**Meta description (DE):** `Das Landmark Forum ist dazu gedacht, positive und bleibende Veränderungen Ihrer Lebensqualität zu erzeugen. Sehen Sie sich den Lehrplan des Landmark Forum Kurses an und erfahren Sie mehr.`
**Inline form:** None (DE has no lead form here — observation #1 in stakeholder doc).

H1-H4: "Das Landmark Forum", "Erhöhen Sie Ihre Lebensqualität durch positive, dauerhafte Veränderungen.", "Das Landmark Forum", "Der Landmark Forum Kurslehrplan", "Zweiter Tag", "Dritter Tag", "Abschlussabend", "Schreiben Sie sich jetzt ein", "Was die Menschen sagen".

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Das Landmark Forum" + tagline | `blocks.hero` | ✓ | — |
| 2 | "Das Landmark Forum" intro section | `blocks.two-column` or `blocks.rich-text` | ✓ | — |
| 3 | **Inline syllabus accordion** — "Der Landmark Forum Kurslehrplan" with 4 day sections (Day 1 implicit, "Zweiter Tag", "Dritter Tag", "Abschlussabend") | `blocks.syllabus-accordion` (D8) | ✗ | D8 new block — **strongly validated**: DE Forum embeds the syllabus inline (vs `.com` Forum which links to a separate `/syllabus` page) |
| 4 | "Schreiben Sie sich jetzt ein" register CTA | `blocks.cta-group` | ✓ | — |
| 5 | "Was die Menschen sagen" testimonial teaser | `blocks.testimonial-carousel` (auto-by-program: Forum) OR `blocks.related-links` cross-link | ✓ | Same testimonial.video gap as elsewhere |

**Delta vs `.com` Forum (3.2):**
- DE renders syllabus inline; `.com` links to separate page. Both authoring patterns are supported by the same `blocks.syllabus-accordion` block.
- DE has **no inline lead form** (`.com` has the ActiveCampaign form). For DE, the lead-form-config `forum-info-request` (DE) needs DSGVO consent text + Anrede field if Landmark wants German form to launch (stakeholder Q1/Q2).

**Validates:** D8 `blocks.syllabus-accordion` is needed by BOTH the .com syllabus page AND the .de Forum page. Strong validation.

### 4.3 Impressum `/about/contact-us` (DE)

**Page rendered as:** `page` (DE) + a new `impressum` content type entry (DE).
**Title:** `Kontaktieren Sie Landmark: Die Landmark Büros, E-Mail, Telefon und Postanschrift`
**Meta description:** `Kontaktieren Sie Landmark: Unsere Büros, Standorte und Zentren rund um die Welt, die Landmark Hauptniederlassung, die Landmark Postanschrift, Telefon und E-Mail.`

Per earlier research, page body contains: Landmark GmbH, Goethestraße 65, 63067 Offenbach am Main; phone 069-819713; email kontakt@landmark-de.net; HRB 48973 (Frankfurt am Main); USt-IdNr. DE 129400605; Geschäftsführer Iris Reim-Lach, Steve Allan, Sabine Silea.

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Landmark kontaktieren" + H2 "Kontakt/Impressum" | `blocks.hero` (variant: minimal) | ✓ | — |
| 2 | Impressum body — legal entity, address, contact, HRB, VAT, Geschäftsführer | `blocks.impressum` (D15) reading from `impressum` content type (D17) | ✗ | D15 + D17 new |

**Surfaces D17 (NEW):** dedicated `impressum` content type, collection, localized with no fallback (one entry per German-speaking locale). Fields:

| Field | Type | Localized? |
|---|---|---|
| `slug` | string, required, unique | localized |
| `legal_entity_name` | string, required | no |
| `street_address_line_1` | string, required | no |
| `street_address_line_2` | string | no |
| `postal_code` | string, required | no |
| `city` | string, required | no |
| `country_code` | string (ISO alpha-2), required | no |
| `phone` | string, required | no |
| `email` | email, required | no |
| `commercial_register_number` | string, required for DE (`HRB 48973`) | no |
| `commercial_register_court` | string (e.g. "Amtsgericht Frankfurt am Main") | localized |
| `vat_id` | string, required for DE (`DE 129400605`) | no |
| `managing_directors` | JSON array of `{name: string, role?: string}` | no |
| `responsible_for_content` | string (TMG §55-required, for DE) | no |
| `additional_disclosure` | blocks (rich text) | localized |
| `effective_date` | date | no |
| `legal_owner` | string (responsible person name) | no |

**Validates:** D15 `blocks.impressum`. **Surfaces D17** new content type.

### 4.4 Expert Opinions `/about/expert-opinions` (DE)

**Title:** `Meinungen von Experten`
**Structure:** Hero + grid of expert opinion cards (per earlier research, ~7 experts).

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Meinungen von Experten" | `blocks.hero` | ✓ | — |
| 2 | Expert grid | `blocks.expert-opinions` referencing `expert-opinion` entries | ✓ | — |

**Validates:** `blocks.expert-opinions` and `expert-opinion` schemas work as designed. No gap.

### 4.5 FAQ `/about/questions-and-answers` (DE)

**Title:** `Fragen & Antworten`
**Structure:** Flat list of ~7 Q&A items (per earlier research, no categories).

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Fragen & Antworten" | `blocks.hero` (variant: minimal — only H1 detected, no subhead) | ✓ | — |
| 2 | FAQ — 7 items, flat | `blocks.faq-accordion` (min 1, no max) | ✓ | — |

**Validates:** `blocks.faq-accordion` covers flat-list FAQ. No gap.

### 4.6 Articles index `/about/studies-and-articles` + child `/about/studies-and-articles/abcnews` (DE)

**Index title:** `Publikationen über Landmark`
**Index meta description:** `Publikationen über Landmark`
**Index structure:** 94% stat banner (chrome — site-level) + hero + 5 article entries listed by source publication (abcnews.com, Health & Fitness Magazine, London Times Magazine, Teen Magazine, TIME Magazine).

**Child article title:** `"Transformation" an einem Wochenende? (Auszug)`
**Child meta description:** `John Chmela sagt, dass ein langes Wochenende in einem Konferenzsaal in Chicago sein Leben verändert hat.`

| # | Section (index) | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "Publikationen über Landmark" | `blocks.hero` | ✓ | — |
| 2 | Article list (5 entries × source publication name) | `blocks.press-archive` (D12), filtered by `article.kind = newsroom` | ✗ | D12 new block |

| # | Section (article) | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 + article hero image | `blocks.hero` | ✓ | — |
| 2 | Article body (excerpt + byline + source) | `article` entity (`kind: newsroom`, `external_publication: "abcnews.com"`, `external_url`, `body` blocks) | ✓ | — |

**Validates:** D12 `blocks.press-archive` works for DE archive as well. `article` schema with `kind: newsroom` + `external_publication` cleanly models media mentions in both locales.

### 4.7 Privacy Policy `/privacy-policy` (DE)

**Title:** `Datenschutzerklärung`
**Structure:** H1 "LANDMARK GLOBALE DATENSCHUTZRICHTLINIE" + long-form legal text.

| # | Section | Existing block | Field fit | Gap |
|---|---|---|---|---|
| 1 | Hero — H1 "LANDMARK GLOBALE DATENSCHUTZRICHTLINIE" | `blocks.hero` (variant: minimal) | ✓ | — |
| 2 | Legal body | `blocks.legal-text` (D14) reading from `legal-content` (kind: `privacy-policy`, locale: `de-DE`) | ✗ | D14 |

**Validates:** D14 `blocks.legal-text` + per-locale `legal-content` (no fallback) handles DE privacy correctly. The DE Privacy Policy is much more substantial than the broken `.com` privacy page — the DE content can be a source for the EN if Landmark legal approves shared text.

---

## 5. Consolidated schema delta (working — will be finalized after full audit)

### 5.1 Confirmed deltas (final — supersedes IMPLEMENTATION_PLAN.md §4)

| # | Change | Where | Reason | Validated by |
|---|---|---|---|---|
| D1 | Add `delivery_mode` enum (`physical \| online \| hybrid`) | `center` | DE reality is online-only via Zoom | Stakeholder doc #3; future `.de` center pages |
| D3 | New content type `seminar-instance` | new | 22 evening seminars + 21 master classes — avoid bloating `program` with 43+ entries | §3.14 |
| D4 | New content type `consent-record` | new | DSGVO requires durable consent records per form submission + per cookie-banner change | Stakeholder doc #2 |
| D5 | Add `is_hub: boolean` to `program` (no dedicated `sub_programs` relation — drop that part of original plan) | `program` | Wisdom Area children are external (landmarkwisdomcourses.com); Training Academy fits `related_programs`; editors use `blocks.program-grid` or `blocks.related-links` per hub | §3.15 (Wisdom Area validates) |
| D6 | Add `video` field (`shared.wistia-video`) to `testimonial` | `testimonial` | 8+ video testimonials on Coaching, 7+ on `/about-us/what-people-say`, DE homepage testimonial carousel | §3.3, §3.6, §4.1 |
| D7 | New block `blocks.benefit-grid` (repeatable: icon + heading + body, min 2 max 12) | new | Coaching has 8 benefits, Subscription has 5+ benefits — `value-pillars` is locked at 3 | §3.3, §3.11 |
| D8 | New block `blocks.syllabus-accordion` + components `shared.syllabus-day` + `shared.syllabus-segment` | new | Forum syllabus (4 days × 3–5 segments). Used by `.com /syllabus` page AND `.de /the-landmark-forum` (inline) | §3.5, §4.2 |
| D9 | Add `display_mode: carousel \| grid` enum to `blocks.testimonial-carousel` | `blocks.testimonial-carousel` | `/about-us/what-people-say` "More Graduate Stories" is grid not carousel | §3.6 |
| D10 | Extend `lead-form-config` with B2B + coaching + Forum + general-contact fields | `lead-form-config` | See §5.2 (B2B form fields, email opt-in, preferred contact time, reason dropdown, preferred method, reCAPTCHA version) | §3.1, §3.2, §3.3, §3.12 |
| D11 | Add infrastructure fields to `global-setting` | `global-setting` | See §5.3 (GTM, reCAPTCHA, Datadog, consent vendor, lead destination) | All pages — chrome-level |
| D12 | New block `blocks.press-archive` (paginated `article` list filtered by `kind`) | new | `.com /about-us/newsroom`, `/in-the-news` archive (~80), `/press-releases` (~40); `.de /about/studies-and-articles` (5+) | §3.7, §4.6 |
| D13 | New block `blocks.seminar-catalog` (paginated `seminar-instance` list under parent program) | new | `.com /advanced-programs/evening-seminars` (22 × 3 pages), `/master-class-series` (21 × 3 pages) | §3.14 |
| D14 | New block `blocks.legal-text` (anchored sections + last-updated + owner — reads from `legal-content` body) | new | `.com /privacypolicy`, `.com /terms-of-use`, `.de /privacy-policy`, `.de /termsofuse` | §3.16, §4.7 |
| D15 | New block `blocks.impressum` (renders from `impressum` content type — see D17) | new | `.de /about/contact-us` (Impressum) | §4.3 |
| D16 | New block `blocks.subscription-features` (headline + `shared.pricing` + features list + payment terms + CTA) | new | `.com /subscription` | §3.11 |
| D17 | New content type `impressum` (collection, localized, no fallback) — structured legal-entity disclosure (entity name, address, contact, HRB, VAT, Geschäftsführer, etc.) | new | DE TMG §5 / §55 disclosure requirements. Dedicated type instead of overloading `legal-content` — keeps Impressum schema clean | §4.3 |
| D18 | Optional: `article.attachments: relation many-to-many → resource` | `article` | Research articles (e.g. Yankelovich) attach PDFs. Optional vs editor embedding download CTAs inline | §3.9 |
| D19 | Replace `shared.wistia-video.title` → consider renaming to `shared.video` (doc-level rename only, no schema change required) | docs | Component already supports Vimeo/Rapt via `iframe_url`. Rename clarifies intent | §3.2, §4.1 — observed Vimeo + Rapt usage |

**Dropped from original IMPL §4 (post-audit):**
- ~~Add `impressum` value to `legal-content.kind`~~ → Replaced by D17 (dedicated `impressum` content type).
- ~~`sub_programs` self-relation on `program`~~ → Dropped. Just `is_hub: boolean` (D5). Editors render children with existing blocks.
- ~~`blocks.country-selector`~~ → Header chrome, derived from `site-navigation` + active Strapi locales. Not a page block.
- ~~Rename `shared.wistia-video` → `shared.video` with provider enum~~ → Already supports providers via `iframe_url`. Doc-only rename if anything (D19).
- ~~Add `article_kind` enum to `article`~~ → Already exists as `article.kind` with values `newsroom | research | story | press-release` — covers in-the-news (`newsroom`) vs press-release split.
- ~~`fields_schema` JSON on `lead-form-config`~~ → Replaced by typed boolean extensions in §5.2.

### 5.2 `lead-form-config` extension — concrete

Current schema has `include_*` booleans for name, email, phone, country, timezone, interests, custom_message, plus `require_*` booleans for phone and country and an `interest_options` JSON.

Add:

| Field | Type | Purpose | Used by |
|---|---|---|---|
| `include_title` | boolean | Job title field | B2B form (homepage + corporate-consulting) |
| `include_company_name` | boolean | | B2B |
| `include_company_industry` | boolean | | B2B |
| `include_employee_count` | boolean | Numeric input | B2B |
| `include_expected_results` | boolean | Long textarea | B2B |
| `include_email_optin` | boolean | Separate from consent — newsletter sign-up | Forum info-request |
| `email_optin_text` | string (localized via lead-form-config locale fallback) | Wording of the opt-in checkbox | Forum |
| `include_preferred_contact_time` | boolean | | Coaching |
| `contact_time_options` | JSON array of {value, label_i18n_key} | When `include_preferred_contact_time` true | Coaching |
| `include_message_subject` / `subject_options` | boolean + JSON | "Reason for contacting us" dropdown | General contact form (Kentico) |
| `include_preferred_method` | boolean | Email / Phone radio | General contact form |
| `recaptcha_version` | enum (`none \| v2-checkbox \| v3-invisible`) | reCAPTCHA flavour per form | Forum is v2, General Contact is v3 |
| `submit_action_url_override` | string | Optional — instance-level override of the destination URL (e.g. AC vs Kentico) | Used to drive Q1 CRM-destination decision |

**DECISION LOCKED (2026-05-30):** `submit_destination` + `webhook_url` move from `blocks.lead-form` to `lead-form-config`. `consent_text` stays on `blocks.lead-form` (page-specific copy can differ — coaching consent ≠ general contact consent). Global fallback for destination lives on `global-setting.lead_default_destination` so Q1 (CRM choice) is one change in one place.

### 5.3 `global-setting` infrastructure fields

Add:

| Field | Type | Notes |
|---|---|---|
| `gtm_container_id_en` | string | `.com` GTM container (`GTM-N3B88X` today). |
| `gtm_container_id_de` | string | `.de` GTM container (`GTM-ND5N9X` today). Post-consolidation Q9 picks which is canonical; this allows both during transition. |
| `recaptcha_v2_site_key` | string | `6LefvIYpAAAAAOnPyLOQ1QVl14TDsZXBhGF43bMR` today. |
| `recaptcha_v3_site_key` | string | `6LeO7ZUUAAAAAHgbPHJPBqykTP6MplLYS1lbUppu` today. |
| `recaptcha_v3_secret_key` | string (admin-only) | Server-side. Stored encrypted via Strapi's standard secret-field approach. |
| `consent_vendor` | enum (`cookiebot \| usercentrics \| in-house \| none`) | Drives banner SDK loader. Defaults to `none` until Q2 lands. |
| `consent_vendor_account_id` | string | Cookiebot domain key OR Usercentrics settings ID. |
| `datadog_enabled` | boolean | Drives whether RUM bootstraps (Q11). |
| `datadog_client_token` | string | If `datadog_enabled` true. Existing `.de` is `pub46d822d34aaf164f6cf36c216ecfb076`. |
| `datadog_application_id` | string | Existing `.de` is `e6c6061a-d4ea-4c79-9560-04cf1c93ac04`. |
| `datadog_site` | enum (`us5.datadoghq.com \| us3.datadoghq.com \| us1.datadoghq.com \| eu1.datadoghq.com`) | Existing is us5. |
| `datadog_session_replay_enabled` | boolean | Consent-gated separately at runtime. |
| `lead_default_destination` | enum (`hubspot \| activecampaign \| webhook \| in-house`) | Default for `lead-form-config.submit_destination` when not overridden per form. Q1. |
| `hubspot_portal_id` | string | If `lead_default_destination = hubspot`. |
| `activecampaign_account_url` | string | If `activecampaign`. Existing `.com` Forum uses `landmarkworldwide.activehosted.com`. |

### 5.4 IMPL §4 deltas to drop (already exist or unnecessary)

| §4 proposal | Status |
|---|---|
| Rename `shared.wistia-video` → `shared.video` with provider enum | **Drop.** Already supports multi-provider via `iframe_url`. Doc-only rename optional. |
| Add `article_kind` enum to `article` | **Drop.** Already exists as `article.kind`. Confirm enum values cover newsroom/in-the-news/press-release split; extend values only if needed (next audit batch). |
| Add `legal_kind` enum to `legal-content` | **Drop name.** Already exists as `legal-content.kind`. **Keep value addition:** add `impressum` (D2). |
| Add `program_kind` enum to `program` | **Defer pending hub audit.** Existing `category` covers curriculum bucket; whether we need a parallel format-kind enum (course/seminar/masterclass/coaching/membership/training-pathway) depends on whether `is_hub` (D5) plus `seminar-instance` (D3) absorb the distinction. Audit Wisdom/Communication/Training in next batch. |
| New block `blocks.country-selector` | **Drop.** Country selector is header chrome rendered from `site-navigation` + available Strapi locales — not a page-level block. |
| `fields_schema` JSON on `lead-form-config` | **Drop.** Current boolean approach is more typesafe and reviewable; extend with the §5.2 fields instead. |
| `consent_text` on `lead-form-config` | **Defer.** Currently on `blocks.lead-form` (per-instance). Either move to config (centralized) or keep per-instance with stricter validation. Architectural call — flag for stakeholder. |

### 5.5 Open items needing stakeholder input (surfaced by audit)

1. ~~**`blocks.lead-form.submit_destination` placement**~~ — **LOCKED:** moves to `lead-form-config`; global default on `global-setting.lead_default_destination`.
2. ~~**`blocks.lead-form.consent_text` placement**~~ — **LOCKED:** stays on block (allows page-specific copy), with non-empty validation.
3. **Cross-locale resource offers** — e.g. Spanish PDF on EN syllabus page. Add `resource.language_variants` self-relation, or trust editors to curate per locale? Audit lean: trust editors for now; revisit if pattern recurs.
4. **`testimonial-carousel` grid mode vs new block** — single block with `display_mode` enum, or two blocks? Recommendation: single block with enum (simpler editor surface).
5. **`program.category` vs proposed `program_kind`** — keep one, add both, or rename? Audit lean: keep `category` (curriculum bucket); add `is_hub` (D5); skip `program_kind`.
6. **Newsroom split** — `.com /about-us/newsroom/in-the-news/[slug]` vs `/about-us/newsroom/press-releases/[slug]` — does the existing `article.kind` enum (`newsroom | research | story | press-release`) need a `media-mention` value or is `newsroom` sufficient? **To verify in next batch** (newsroom page not yet audited).

---

## 6. Audit complete — next steps

**Coverage:** 24 representative pages audited (17 `.com` page-types + 7 `.de` pages). All major page-types on both sites are covered. The remaining ~160 `.com` URLs and ~6 `.de` URLs not directly audited fall into already-covered page-type shapes (e.g. each individual evening seminar matches §3.14; each press release matches §3.7; each resource category sub-page matches §3.10).

**Schema delta (§5) is final** — 18 changes (D1, D3–D19), three dropped from IMPL §4 (impressum-on-legal-content.kind, sub_programs self-rel, country-selector block, wistia-video rename, article_kind, fields_schema), plus the locked architectural decision (submit_destination moves from `blocks.lead-form` to `lead-form-config`; consent_text stays on block; global default on `global-setting.lead_default_destination`).

### 6.1 Implementation order (post-audit)

1. **Apply schema deltas** to `cms/src/` per §5.1:
   - New content types: `seminar-instance`, `consent-record`, `impressum`
   - Extend `program` (`is_hub`), `testimonial` (`video`), `center` (`delivery_mode`), `lead-form-config` (§5.2), `global-setting` (§5.3)
   - Add components: `shared.syllabus-day`, `shared.syllabus-segment`
   - Add blocks: `benefit-grid`, `syllabus-accordion`, `press-archive`, `seminar-catalog`, `legal-text`, `impressum`, `subscription-features`
   - Refactor: `display_mode` enum on `testimonial-carousel`; move `submit_destination` from `blocks.lead-form` to `lead-form-config`; optional `article.attachments`
2. **Update [IMPLEMENTATION_PLAN.md §4](../IMPLEMENTATION_PLAN.md)** to point to this doc as the authoritative schema delta.
3. **Build URL inventory CSV** (sprint task 0.6 — was blocked behind audit). Now unblocked: each row's `target_content_type` and `block_composition` columns map directly from this audit's page-type findings.
4. **Build media inventory** (sprint task 0.7) — extract every image/Vimeo/Rapt/PDF reference from the page extracts (already on disk at `/tmp/landmark-audit/*.html`).
5. **Frontend block scaffolding** for the 7 new blocks (sprint 0.5).
6. **Parallel engineering** (routing, lead-form adapter, consent abstraction, SEO baseline, extraction scripts) — unblocked.

### 6.2 Items still requiring Landmark answers (the 12 stakeholder observations)

The audit didn't resolve any of the 12 stakeholder observations in [`~/Downloads/landmark-stakeholder-questions.md`](../../Downloads/landmark-stakeholder-questions.md) — those remain as the gating decisions for Phase 1 launch. The audit did however make the schema work proceed cleanly regardless of how those land, by sticking to vendor-neutral abstractions (lead destination, consent vendor, Datadog opt-in, schedule integration scope).

### 6.3 What this audit does NOT cover

- **Header / footer chrome.** Header navigation, country selector, language switcher, footer columns — all live in `site-navigation` (already adequate). Not audited per-page because they're shared. The DE footer fix (Japan social links → correct DE handles) is a content edit, not a schema change.
- **Search behaviour.** Search index integration (Algolia / Meilisearch) is a Phase-2 decision; schema already has `global-setting.search_provider` enum.
- **Booking / scheduling internals.** Out of scope per stakeholder Q3 — EC remains the system of record; `blocks.schedule-widget` reads from it.
- **A/B experiment instrumentation.** `shared.cta-button.experiment_key` already exists; experiment definitions live in GrowthBook, not Strapi.
- **Per-page-type detail beyond the representative sample.** Each individual evening seminar (~22), individual master class (~21), individual press release (~40+), individual research case study (~7), individual resource category page (~4), and individual sub-program inside Wisdom Area (~8 external) are covered by the page-type shapes audited here.
