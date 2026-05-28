# Landmark Worldwide — Content Model

Design artifacts for the Strapi v5 content model that underpins the consolidated platform. These deliverables are the input to two downstream workstreams:

- **Strapi backend scaffold** — `strapi/src/` is laid out as it will sit inside the Strapi project, so the schemas drop in directly when the project is scaffolded.
- **Next.js frontend** — `types/content.ts` mirrors the model as TypeScript interfaces for the App Router components and API client.

## Contents

| File | Purpose | Audience |
|---|---|---|
| [design.md](design.md) | Content types, relationships, i18n strategy, and rationale. Stakeholder-readable. | Landmark + NOI architects, editorial leads |
| [block-catalog.md](block-catalog.md) | The editorial block library — every block editors can place on a page, with fields, variants, and usage rules. | NOI frontend dev, editor trainers, Landmark regional editors |
| [strapi/src/api/](strapi/src/api/) | Collection and single type schema files. Drop into Strapi `src/api/`. | NOI backend dev |
| [strapi/src/components/](strapi/src/components/) | Block and shared component schemas. Drop into Strapi `src/components/`. | NOI backend dev |
| [types/content.ts](types/content.ts) | TypeScript interfaces for the Next.js frontend. | NOI frontend dev |

## Status

**v0.1 — initial draft, 2026-05-28.** Grounded in live inspection of 6 source sites (US, UK, DE, BR, US-ES, KR) representing all five source CMS platforms. Pending validation: Phase 1 site content audit (BR, HK, KE, TR, elforolandmark, KR), then refinement before Strapi scaffolding begins.

## Source-of-truth principle

If schemas and the design doc disagree, **the schemas are authoritative for Strapi config; the design doc is authoritative for intent**. Keep both in sync via PR review when changes are proposed.
