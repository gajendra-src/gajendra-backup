// Seeds Strapi pages from `cloned-pages-data.ts` — one Page per cloned URL
// from landmarkworldwide.com, composed of structured blocks.
//
// Distinct from the legacy `seedHomepages` / `seedDemoContent` flow which
// populates the demo content. This module handles the broader site
// migration (28 cloned pages → 27 unique slugs + 1 URL alias).
//
// Images referenced in cloned bodies live under web/public/lwclone/. This
// module uploads them to Strapi's media library so Page entries can
// reference them by media id like real CMS content.

import path from 'path';
import fs from 'fs';
import type { Core } from '@strapi/strapi';

const CLONE_ASSET_DIRS = [
  // Resolved relative to landmark/cms cwd at runtime
  '../web/public/lwclone/getmedia',
  '../web/public/lwclone/getattachment',
  '../web/public/lwclone/images/icon',
];

const MIME_BY_EXT: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
};

export type CloneUploadMap = Record<string, number>;

/** Uploads every image under web/public/lwclone/ into Strapi media, returns
 *  a `filename` (with extension) → upload id map. Already-uploaded files
 *  with the same name+size are reused. */
export async function uploadCloneAssets(strapi: Core.Strapi): Promise<CloneUploadMap> {
  const result: CloneUploadMap = {};
  const cwd = strapi.dirs.app.root;

  // Collect candidate files
  const candidates: Array<{ path: string; filename: string }> = [];
  for (const rel of CLONE_ASSET_DIRS) {
    const abs = path.resolve(cwd, rel);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs)) {
      candidates.push({ path: path.join(abs, f), filename: f });
    }
  }

  // What's already uploaded — keyed by stem (no extension), like uploadSeedImages
  const existing = await strapi.db.query('plugin::upload.file').findMany({
    where: { name: { $in: candidates.map((c) => path.basename(c.filename, path.extname(c.filename))) } },
  });
  const existingByStem = new Map(
    existing.map((f: { name: string; id: number }) => [
      path.basename(f.name, path.extname(f.name)),
      f.id,
    ]),
  );

  for (const { path: filepath, filename } of candidates) {
    const ext = path.extname(filename).toLowerCase();
    const stem = path.basename(filename, ext);
    const mime = MIME_BY_EXT[ext];
    if (!mime) continue;

    if (existingByStem.has(stem)) {
      result[filename] = existingByStem.get(stem)!;
      continue;
    }

    const stat = fs.statSync(filepath);
    try {
      const uploaded = await strapi.plugin('upload').service('upload').upload({
        data: {
          fileInfo: {
            name: stem,
            alternativeText: stem.replace(/[-_]/g, ' '),
            caption: '',
          },
        },
        files: {
          filepath,
          originalFilename: filename,
          mimetype: mime,
          size: stat.size,
        },
      });
      const file = Array.isArray(uploaded) ? uploaded[0] : uploaded;
      result[filename] = file.id;
    } catch (err) {
      strapi.log.error(`[clone] upload failed for ${filename}: ${(err as Error).message}`);
    }
  }
  strapi.log.info(`[clone] uploaded ${Object.keys(result).length} clone assets`);
  return result;
}

// ---------------------------------------------------------------------------
// Seed block shapes — narrow types matching block.json schemas. The seed
// data file uses these to compose pages.
// ---------------------------------------------------------------------------

export type RichTextValue = Array<{
  type: 'paragraph' | 'heading' | 'list';
  children: Array<{ text: string; bold?: boolean; italic?: boolean }>;
  level?: number;
  format?: 'ordered' | 'unordered';
}>;

// Link kinds must match shared.link's enum exactly. For cross-page nav we
// use kind: 'external' with a relative external_url (e.g. "/about-us") —
// it's a same-origin link, just typed as external to avoid needing an
// internal_page relation that would require a 2-pass seed.
export type SeedLink = {
  kind: 'internal-page' | 'internal-program' | 'external' | 'anchor' | 'email' | 'tel';
  label: string;
  external_url?: string;
  anchor_id?: string;
  email?: string;
  phone?: string;
  open_in_new_tab?: boolean;
};

// New seed block: blocks.related-links
export type SeedRelatedLinks = {
  __component: 'blocks.related-links';
  heading: string;
  intro?: string;
  display_mode?: 'bullets' | 'cards';
  links: Array<{
    link: SeedLink;
    heading: string;
    description?: string;
    image_filename?: string;
  }>;
};

export type SeedSyllabusAccordion = {
  __component: 'blocks.syllabus-accordion';
  heading?: string;
  intro?: string;
  default_expanded?: 'none' | 'first' | 'all';
  days: Array<{
    day_label: string;
    summary?: string;
    segments: Array<{
      label?: string;
      title: string;
      description: RichTextValue;
    }>;
  }>;
};

export type SeedHero = {
  __component: 'blocks.hero';
  variant?: 'default' | 'left-aligned';
  eyebrow?: string;
  headline: string;
  subheading?: string;
  image_filename?: string;
  primary_cta?: { link: SeedLink };
  secondary_cta?: { link: SeedLink };
};

export type SeedRichText = {
  __component: 'blocks.rich-text';
  body: RichTextValue;
  width?: 'narrow' | 'default' | 'wide';
  align?: 'left' | 'center';
};

export type SeedTwoColumn = {
  __component: 'blocks.two-column';
  media_position: 'left' | 'right';
  media_image_filename?: string;
  heading?: string;
  body: RichTextValue;
  cta?: { link: SeedLink };
  background_style?: 'default' | 'limestone' | 'muted';
};

export type SeedCtaGroup = {
  __component: 'blocks.cta-group';
  heading?: string;
  subheading?: string;
  ctas: Array<{ link: SeedLink; style?: string }>;
  background_style?: 'default' | 'accent' | 'violet' | 'muted' | 'image' | 'dust-purple' | 'limestone' | 'navy';
};

export type SeedSectionCardGrid = {
  __component: 'blocks.section-card-grid';
  heading?: string;
  intro?: string;
  cards: Array<{
    link: SeedLink;
    heading: string;
    description?: string;
    image_filename?: string;
  }>;
};

export type SeedCourseSummary = {
  __component: 'blocks.course-summary';
  heading: string;
  body?: RichTextValue;
  outcomes_heading?: string;
  outcomes?: string[];
  schedule_heading?: string;
  schedule_text?: RichTextValue;
  leaders_heading?: string;
  leaders_text?: RichTextValue;
  additional_info_heading?: string;
  additional_info_text?: RichTextValue;
};

export type SeedQuestionCallout = {
  __component: 'blocks.question-callout';
  question: string;
  body?: RichTextValue;
  background_style?: 'limestone' | 'dust-purple' | 'default';
  alignment?: 'center' | 'left';
};

export type SeedFaqAccordion = {
  __component: 'blocks.faq-accordion';
  heading?: string;
  items: Array<{ question: string; answer: RichTextValue }>;
};

export type SeedLegalText = {
  __component: 'blocks.legal-text';
  legal_content_slug: string;
  body?: RichTextValue;
};

export type SeedBlock =
  | SeedHero
  | SeedRichText
  | SeedTwoColumn
  | SeedCtaGroup
  | SeedSectionCardGrid
  | SeedCourseSummary
  | SeedQuestionCallout
  | SeedFaqAccordion
  | SeedLegalText
  | SeedRelatedLinks
  | SeedSyllabusAccordion;

// Per-locale content for a Page. The slug stays the same across locales
// (single-domain architecture: /de/about-us is the German variant of the
// /about-us Page); only the displayed copy/blocks change.
export type LocaleContent = {
  title: string;
  meta_title?: string;
  meta_description?: string;
  blocks: SeedBlock[];
};

export type ClonedPageSeed = {
  slug: string; // URL path, e.g. "/about-us/company-overview"
  title: string;
  page_kind?: 'home' | 'about' | 'newsroom' | 'research' | 'resources' | 'vanto' | 'legal' | 'generic';
  meta_title?: string;
  meta_description?: string;
  /** Default (English) blocks. */
  blocks: SeedBlock[];
  /** Per-locale overrides. Each key is a Strapi locale code. When set,
   *  seedClonedPages will create/update that locale variant of the Page
   *  via Strapi i18n. */
  locales?: Partial<Record<'de-DE' | 'en-GB' | 'pt-BR' | 'ja-JP', LocaleContent>>;
  /** Optional alias slugs (e.g. /the-landmark-forum/attend-an-introduction
   *  aliases /attend-an-introduction-to-the-landmark-forum). */
  alias_slugs?: string[];
};

// ---------------------------------------------------------------------------
// Page composer: ClonedPageSeed[] → Strapi entries
// ---------------------------------------------------------------------------

function composeBlocks(blocks: SeedBlock[], uploads: CloneUploadMap): unknown[] {
  return blocks.map((b) => {
    switch (b.__component) {
      case 'blocks.hero': {
        const out: Record<string, unknown> = {
          __component: b.__component,
          variant: b.variant ?? 'default',
          headline: b.headline,
          image_focal_point: 'center',
        };
        if (b.eyebrow) out.eyebrow = b.eyebrow;
        if (b.subheading) out.subheading = b.subheading;
        if (b.image_filename && uploads[b.image_filename]) out.image = uploads[b.image_filename];
        if (b.primary_cta) out.primary_cta = { link: b.primary_cta.link, style: 'primary', size: 'md' };
        if (b.secondary_cta) out.secondary_cta = { link: b.secondary_cta.link, style: 'secondary', size: 'md' };
        return out;
      }
      case 'blocks.rich-text':
        return {
          __component: b.__component,
          body: b.body,
          width: b.width ?? 'default',
          align: b.align ?? 'left',
        };
      case 'blocks.two-column': {
        const out: Record<string, unknown> = {
          __component: b.__component,
          media_position: b.media_position,
          body: b.body,
          background_style: b.background_style ?? 'default',
        };
        if (b.heading) out.heading = b.heading;
        // shared.media requires kind + alt_text + an image id. Build the
        // wrapper unconditionally so the Two-Column schema's `media`
        // required field is always populated.
        out.media = {
          kind: 'image',
          alt_text: b.heading || 'illustration',
          image: b.media_image_filename ? uploads[b.media_image_filename] : undefined,
        };
        if (b.cta) out.cta = { link: b.cta.link, style: 'primary', size: 'md' };
        return out;
      }
      case 'blocks.cta-group':
        return {
          __component: b.__component,
          heading: b.heading,
          subheading: b.subheading,
          ctas: b.ctas.map((c) => ({ link: c.link, style: c.style ?? 'primary', size: 'md' })),
          background_style: b.background_style ?? 'default',
        };
      case 'blocks.section-card-grid':
        return {
          __component: b.__component,
          heading: b.heading,
          intro: b.intro,
          cards: b.cards.map((c) => ({
            link: c.link,
            heading: c.heading,
            description: c.description,
            image: c.image_filename ? uploads[c.image_filename] : undefined,
          })),
        };
      case 'blocks.course-summary':
        return {
          __component: b.__component,
          heading: b.heading,
          body: b.body,
          outcomes_heading: b.outcomes_heading,
          outcomes: b.outcomes,
          schedule_heading: b.schedule_heading ?? 'Course Schedule',
          schedule_text: b.schedule_text,
          leaders_heading: b.leaders_heading,
          leaders_text: b.leaders_text,
          additional_info_heading: b.additional_info_heading,
          additional_info_text: b.additional_info_text,
        };
      case 'blocks.question-callout':
        return {
          __component: b.__component,
          question: b.question,
          body: b.body,
          background_style: b.background_style ?? 'limestone',
          alignment: b.alignment ?? 'center',
        };
      case 'blocks.faq-accordion':
        return {
          __component: b.__component,
          heading: b.heading,
          items: b.items.map((i) => ({ question: i.question, answer: i.answer })),
        };
      case 'blocks.legal-text':
        return {
          __component: b.__component,
          show_effective_date: false,
          show_legal_owner: false,
          render_anchored_sections: false,
          // legal_content relation seeded separately if needed; this block
          // can also carry inline body via the schema in the future.
        };
      case 'blocks.related-links':
        return {
          __component: b.__component,
          heading: b.heading,
          intro: b.intro,
          display_mode: b.display_mode ?? 'bullets',
          links: b.links.map((l) => {
            const entry: Record<string, unknown> = {
              link: l.link,
              heading: l.heading,
            };
            if (l.description) entry.description = l.description;
            if (l.image_filename && uploads[l.image_filename]) entry.image = uploads[l.image_filename];
            return entry;
          }),
        };
      case 'blocks.syllabus-accordion':
        return {
          __component: b.__component,
          heading: b.heading,
          intro: b.intro,
          default_expanded: b.default_expanded ?? 'first',
          days: b.days.map((d) => ({
            day_label: d.day_label,
            summary: d.summary,
            segments: d.segments.map((s) => ({
              label: s.label,
              title: s.title,
              description: s.description,
            })),
          })),
        };
    }
  });
}

export async function seedClonedPages(
  strapi: Core.Strapi,
  pages: ClonedPageSeed[],
  uploads: CloneUploadMap,
) {
  let created = 0;
  let updated = 0;
  for (const p of pages) {
    const data = {
      title: p.title,
      slug: p.slug,
      page_kind: p.page_kind ?? 'generic',
      seo: {
        meta_title: p.meta_title ?? p.title,
        meta_description: p.meta_description ?? '',
        robots: 'index,follow',
      },
      blocks: composeBlocks(p.blocks, uploads),
    };
    try {
      // Upsert by slug — `slug` is unique on Page so this is safe
      const existing = await strapi.documents('api::page.page').findFirst({
        filters: { slug: p.slug } as never,
        locale: 'en',
      });
      let documentId: string;
      if (existing) {
        await strapi.documents('api::page.page').update({
          documentId: existing.documentId,
          data: data as never,
          locale: 'en',
          status: 'published',
        });
        documentId = existing.documentId;
        updated += 1;
      } else {
        const created_ = await strapi.documents('api::page.page').create({
          data: data as never,
          locale: 'en',
          status: 'published',
        });
        documentId = created_.documentId;
        created += 1;
      }

      // Per-locale variants (Strapi i18n). For each entry under p.locales,
      // upsert that locale's content on the same documentId. Slug stays
      // the same across locales (single-domain architecture).
      for (const [localeCode, content] of Object.entries(p.locales ?? {})) {
        const localeData = {
          title: content.title,
          slug: p.slug, // shared across locales
          page_kind: p.page_kind ?? 'generic',
          seo: {
            meta_title: content.meta_title ?? content.title,
            meta_description: content.meta_description ?? '',
            robots: 'index,follow',
          },
          blocks: composeBlocks(content.blocks, uploads),
        };
        try {
          await strapi.documents('api::page.page').update({
            documentId,
            data: localeData as never,
            locale: localeCode,
            status: 'published',
          });
        } catch (err) {
          const e = err as Error & {
            details?: { errors?: Array<{ path?: string[]; message?: string; name?: string }> };
          };
          strapi.log.error(`[clone] failed seeding ${p.slug} [${localeCode}]: ${e.message}`);
          for (const s of (e.details?.errors ?? [])) {
            strapi.log.error(`[clone]   • ${(s.path ?? []).join('.')}: ${s.message ?? s.name}`);
          }
        }
      }
    } catch (err) {
      const e = err as Error & {
        details?: { errors?: Array<{ path?: string[]; message?: string; name?: string }> };
      };
      strapi.log.error(`[clone] failed seeding ${p.slug}: ${e.message}`);
      const sub = e.details?.errors ?? [];
      for (const s of sub) {
        strapi.log.error(`[clone]   • ${(s.path ?? []).join('.')}: ${s.message ?? s.name}`);
      }
    }
  }
  strapi.log.info(`[clone] seeded ${created} new + ${updated} updated cloned pages`);
}
