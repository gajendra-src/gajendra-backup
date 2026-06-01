# Editor Walkthrough — Landmark Worldwide CMS

This walkthrough shows the day-to-day workflow in the consolidated Strapi platform. Use this in the demo Part 5 (Editor Experience) and as a reference for editor onboarding planning.

The model is built around **how Landmark actually works today**: a small global editorial team authors source content in English, machine translation populates locale drafts, and the translation team (mixed staff + contractors) reviews and publishes per locale. The platform stays flexible — countries that justify a dedicated regional editor role can add one without redesign.

---

## Logging in

URL: http://localhost:1337/admin

Demo credentials:
- Email: `demo@landmark.local`
- Password: `Demo12345!`

In production, each contributor has their own account with role-based access scoped to what they're allowed to touch (a locale, a content type, or both).

---

## The admin landing screen

After login, the editor sees:
- **Content Manager** (left nav) — the place for editing day-to-day content
- **Content-Type Builder** (admin only) — for evolving the schema, not for editorial use
- **Media Library** — uploaded images, PDFs, videos
- **Settings** — i18n, roles, plugins

A contributor lives in **Content Manager** 95% of the time. Which entries and locales they see depends on their role (see "Roles" below).

---

## The default workflow — author once, translate, review, publish

Most pages flow through these four steps. The platform supports each step with a distinct UI surface, but a single user can wear multiple hats where the team is small.

**Step 1 — Global editor authors in English.**

1. Click **Content Manager → Collection Types → Page**.
2. Click the "Home" entry, locale switcher set to **English (en)**.
3. Edit or add blocks (Hero, Stat Callout, Value Pillars, Program Grid, etc.) using the dynamic zone.
4. Save as draft. Publish to make the English page live.

The English version is the **source of truth** — translation always derives from it.

**Step 2 — Auto-translate populates other locale drafts.**

5. With the entry open, the global editor (or a translator) clicks **Translate from English → all locales** (or pick specific locales).
6. Machine translation (DeepL / OpenAI / Google — configurable per content type) fills the localized fields on every other locale variant.
7. Each translated locale is saved as a **draft** with status `mt-draft`. Nothing goes live without review.

**Step 3 — Translation team reviews per locale.**

8. A translation reviewer (staff or contracted) opens the entry, switches to their locale (e.g. `de-DE`).
9. They see the machine output side-by-side with the EN source. They edit anywhere it doesn't sound right.
10. They mark the locale entry **reviewed** and click **Publish**.

The MT pass typically gets ~85% there. The reviewer's job is to fix the rest — brand voice, idioms, tone, regional terminology. This is the workflow Landmark already runs in production today; the platform just makes the artefacts trackable.

**Step 4 — ISR picks it up.**

11. Within 60 seconds (the ISR revalidation window), the change is live at https://web-production-c1fe3.up.railway.app/de-DE.

---

## What this replaces

In Landmark's current world, the same change requires logging into a different CMS for each affected site (5 CMSes across 24 sites), recreating the layout per region, copy-pasting translations from email/document attachments, and praying nobody desyncs the brand statistic. Here, the structure is shared by construction; only the words change per locale; and translation is a first-class workflow surface inside the platform.

---

## What an editor *cannot* do — by design

The schema is the contract. Editors cannot:

- **Write raw HTML or CSS in fields.** Rich text fields use a constrained editor; the rest are structured (string, image, link, enum).
- **Compose new blocks.** Adding a new block to the catalogue requires schema + frontend + design changes (deliberate friction — see `content-model/block-catalog.md` §"Adding a New Block").
- **Edit fields outside their assigned scope.** Roles can be locale-scoped, type-scoped, or both.
- **Change global brand constants.** The 94% statistic, 3.5M graduates, brand colors live in the Global Settings single type — only Super Admins can edit.
- **Publish without consent text on lead forms** (where applicable). The schema marks consent text as required.
- **Publish a translation that was machine-generated and never reviewed.** The `mt-draft` status flag exists so reviewers can filter to "needs review" and so publish actions on un-reviewed drafts can be gated by role.

This is the "brand consistency at scale, by construction" point from the architecture story — editors have full creative latitude *within* the catalogue, none *outside* it.

---

## Roles (planned for production)

The role set is intentionally small and pragmatic. Most of Landmark's content production flows through three roles — Global Editor, Translation Reviewer, Legal Reviewer. The Regional Editor role exists for the small number of countries that justify a dedicated editorial seat.

| Role | Scope | Permissions | When used |
|---|---|---|---|
| Super Admin | Global | Everything. NOI + Landmark global ops. | Platform-level admin. |
| Global Editor | All locales, EN source | Create/edit/publish English source content. Trigger auto-translation across locales. | The default authoring role. Used by the global editorial team. |
| Translation Reviewer | One or more locales, localized fields only | Edit + publish translated locale variants. Cannot create new content or change EN. | Used by the translation team (staff + contractors). Multiple reviewers per locale is supported. |
| Legal Reviewer (Regional) | One locale, `legal-content` only | Edit / publish legal content (terms, privacy, GDPR) for their locale. No fallback applies. | Used per market where a named legal owner is required. |
| Regional Editor (optional) | One locale, all content types | Full edit + publish on their locale. Can compose pages independently of the EN source. | Optional. Stand up for countries where the local team operates independently from the global editorial cadence. |
| Read-only Reviewer | Configurable | View + comment but not publish. | Stakeholder review, brand QA, legal preview. |

For the demo, we use a single Super Admin to walk through all surfaces. The role separation is shipped as part of Phase 1 of the production migration. Roles can be reshaped per market without code changes — they're Strapi RBAC configuration.

---

## A typical workflow week, by team

**The global editorial team** authors a campaign update on the EN homepage hero. They publish EN immediately, then click "Translate from English" — drafts appear in all 4 other locales within a few seconds.

**The translation team** sees the new drafts in their queue (filter: locale = de-DE, status = mt-draft). A reviewer opens the German variant, tightens the wording on the new hero subhead, and publishes. The German site updates within 60 seconds.

**The Portuguese reviewer** (a contractor) gets a Strapi invite for one locale only. They see exactly the entries that need their attention, nothing else, no risk of touching the source.

**The German legal reviewer** updates the German GDPR notice in `legal-content`. The German site's `/privacy` route serves the new version; the US `/privacy` is unaffected (no fallback for legal content — see `content-model/design.md` §2.4).

**The global content manager** updates the **Global Settings → brand_statistic_main** from "94%" to "95%" after a new survey. Every site, every locale, every page that uses the Stat Callout block with `pull_from_global: true` updates simultaneously. No translator had to touch anything.

---

## Translation workflow details

**Translation engine.** Pluggable per content type. Default for the demo is OpenAI (best brand-voice fidelity); DeepL is the production default for high-volume locale pairs; Google Translate is the cost-optimised fallback. Each is wired through `strapi-plugin-translate`.

**Glossary support.** Brand terms (program names: "Forum", "Advanced Course", "Self-Expression and Leadership Program"; trademarks; legal phrases) live in a shared glossary that's passed to the translation engine to keep them consistent across locales.

**Per-locale status.** Each locale entry carries a status: `mt-draft` (auto-translated, awaiting review), `in-review` (human is editing), `reviewed` (cleared for publish), `published` (live). Reviewers filter on status.

**Re-translation on source edit.** When the EN source changes after locale variants exist, the affected locale entries auto-flag as **stale**. The reviewer sees a diff of what changed in EN and decides whether to re-translate, manually patch, or accept-as-is.

**Audit trail.** Every translation action (auto-translate, edit, review, publish) is logged with user + timestamp. Useful for both compliance and debugging "who changed this and why".

---

## Migration of editorial teams (Phase considerations)

| Phase | Editorial team transition |
|---|---|
| 1 — WordPress / IMWeb | These teams are typically smaller. Transition is shortest — Strapi feels familiar. Plan: 1-day training (authoring + auto-translate) + 1-week supported go-live. Translation team trained on the review workflow separately. |
| 2 — Kentico | These teams are used to a more structured CMS. Transition is moderate. Plan: 2-day training (block library + review workflow) + 2-week supported go-live per region. |
| 3 — Sitecore | These teams may be deeply embedded in Sitecore's editorial habits, including page-builder-like surfaces. Transition is most involved. Plan: 3-day training + workshops covering the dynamic zone model + 3-4 week supported go-live per region. |

**Editorial readiness is a go-live gate per region** — no DNS cutover until the workflow (author → translate → review → publish) is running cleanly for at least one publishing cycle.

---

## Where to extend this

To add a new block (for example, an "Awards Carousel" block):

1. **Propose** — write a 1-page rationale: what editorial need isn't met by the existing 16 blocks?
2. **Design** — Figma spec from the design team
3. **Schema** — new file in `cms/src/components/blocks/awards-carousel.json`
4. **Frontend** — new component in `web/components/blocks/AwardsCarousel.tsx`
5. **Add to allowed dynamic zones** — update the `page` schema (and `program` if it should be available there too)
6. **Document** — add to `content-model/block-catalog.md`
7. **Train** — release note + screenshot for editors and the translation team

This six-step gate is *deliberate*. It keeps the block catalogue small, well-understood, and consistent — which is exactly the property that prevents the regional drift that today plagues the multi-CMS estate.
