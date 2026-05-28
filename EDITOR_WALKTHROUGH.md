# Editor Walkthrough — Landmark Worldwide CMS

This walkthrough shows what a regional editor's daily experience looks like in the consolidated Strapi platform. Use this in the demo Part 5 (Editor Experience) and as a reference for editor onboarding planning.

---

## Logging in

URL: http://localhost:1337/admin

Demo credentials:
- Email: `demo@landmark.local`
- Password: `Demo12345!`

In production, every regional editor has their own account with role-based access scoped to their locale.

---

## The admin landing screen

After login, the editor sees:
- **Content Manager** (left nav) — the place for editing day-to-day content
- **Content-Type Builder** (admin only) — for evolving the schema, not for editorial use
- **Media Library** — uploaded images, PDFs, videos
- **Settings** — i18n, roles, plugins

A regional editor lives in **Content Manager** 95% of the time.

---

## Editing the homepage in a regional locale

1. Click **Content Manager → Collection Types → Page**.
2. The list shows one "Home" entry. Click it.
3. **Top-right corner: locale switcher.** Switch from "English (en)" to "Deutsch (de-DE)".
4. The editor now sees the German version of the homepage entry.
5. Each field is either:
   - **Localized** (the editor can change it for this locale only)
   - **Shared across locales** (the editor sees it but can only edit on the default locale)
6. The **Blocks** section is a dynamic zone — the editor can:
   - Click a block to expand and edit its fields
   - Add a new block from the catalogue (Hero, Stat Callout, Value Pillars, Program Grid, etc.)
   - Drag blocks to reorder
   - Remove a block
7. Click **Save** (saves as draft).
8. Click **Publish** to push live.

Within 60 seconds (the ISR revalidation window), the change is live at http://localhost:3000/de-DE.

---

## What an editor *cannot* do — by design

The schema is the contract. Editors cannot:

- **Write raw HTML or CSS in fields.** Rich text fields use a constrained editor; the rest are structured (string, image, link, enum).
- **Compose new blocks.** Adding a new block to the catalogue requires schema + frontend + design changes (deliberate friction — see `content-model/block-catalog.md` §"Adding a New Block").
- **Edit fields outside their locale.** Regional editor roles are locale-scoped.
- **Change global brand constants.** The 94% statistic, 3.5M graduates, brand colors live in the Global Settings single type — only Super Admins can edit.
- **Publish without consent text on lead forms** (where applicable). The schema marks consent text as required.

This is the "brand consistency at scale, by construction" point from the architecture story — editors have full creative latitude *within* the catalogue, none *outside* it.

---

## Roles (planned for production)

| Role | Scope | Permissions |
|---|---|---|
| Super Admin | Global | Everything. NOI + Landmark global ops. |
| Content Manager (Global) | All locales, all types | Edit any content, publish, manage media. |
| Content Manager (Regional) | One locale, all types | Edit / publish content in their locale only. |
| Legal Reviewer (Regional) | One locale, `legal-content` only | Edit / publish legal content (terms, privacy, GDPR) for their locale. |
| Translator (Regional) | One locale, read all + write localized fields | Translate existing entries; cannot create new content. |
| Editor (Read-only) | Configurable | View + comment but not publish. |

For the demo, we use a single Super Admin to walk through all surfaces. The role separation is shipped as part of Phase 1 of the production migration.

---

## A typical editor day, by region

**A US editor** logs in, opens the **Page → Home** entry on the `en` locale, updates the hero subhead for a campaign, hits Publish. ISR picks it up within 60 seconds.

**A German editor** logs into the same Strapi instance, switches the locale to `de-DE`, updates the same homepage entry — but only the German fields. The US version is unaffected.

**A Japanese editor** translates a new testimonial that was captured originally in English. They open the testimonial entry on the `en` locale to see the source, then switch to `ja-JP` and translate the quote, title, and location fields.

**A legal reviewer in Germany** updates the German GDPR notice in `legal-content`. The German Sites's `/privacy` route serves the new version; the US `/privacy` is unaffected (no fallback for legal content — see `content-model/design.md` §2.4).

**The global content manager** updates the **Global Settings → brand_statistic_main** from "94%" to "95%" after a new survey. Every site, every locale, every page that uses the Stat Callout block with `pull_from_global: true` updates simultaneously. No regional editor had to touch anything.

---

## Migration of editorial teams (Phase considerations)

| Phase | Editorial team transition |
|---|---|
| 1 — WordPress / IMWeb | These teams are typically smaller and used to lightweight tooling. Transition is shortest — Strapi feels familiar. Plan: 1-day training + 1-week supported go-live. |
| 2 — Kentico | These teams are used to a more structured CMS. Transition is moderate. Plan: 2-day training (block library + i18n workflow) + 2-week supported go-live per region. |
| 3 — Sitecore | These teams may be deeply embedded in Sitecore's editorial habits, including page-builder-like surfaces. Transition is most involved. Plan: 3-day training + workshops covering the dynamic zone model + 3-4 week supported go-live per region. |

**Editor readiness is a go-live gate per region** — no DNS cutover until editors are independently shipping content in the new platform for at least one publishing cycle.

---

## Where to extend this

To add a new block (for example, an "Awards Carousel" block):

1. **Propose** — write a 1-page rationale: what editorial need isn't met by the existing 16 blocks?
2. **Design** — Figma spec from the design team
3. **Schema** — new file in `cms/src/components/blocks/awards-carousel.json`
4. **Frontend** — new component in `web/components/blocks/AwardsCarousel.tsx`
5. **Add to allowed dynamic zones** — update the `page` schema (and `program` if it should be available there too)
6. **Document** — add to `content-model/block-catalog.md`
7. **Train** — release note + screenshot for editors

This six-step gate is *deliberate*. It keeps the block catalogue small, well-understood, and consistent — which is exactly the property that prevents the regional drift that today plagues the multi-CMS estate.
