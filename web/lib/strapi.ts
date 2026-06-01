// Locale-aware Strapi API client.
// Server components call these helpers to fetch content for the current locale.

import qs from "qs";
import type { Locale } from "./locales";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

export const STRAPI_API = `${STRAPI_URL}/api`;
export const STRAPI_PUBLIC = STRAPI_URL;

interface FetchOptions {
  locale: Locale | "en";
  query?: Record<string, unknown>;
  cache?: RequestCache;
  revalidate?: number;
}

async function strapiFetch<T>(
  path: string,
  options: FetchOptions,
): Promise<T> {
  // When Next.js draft mode is enabled (set by /api/preview/enter), pass
  // ?status=draft to Strapi so we fetch the unpublished draft variant of
  // each entry. Otherwise default to published.
  //
  // Lazy-imported to keep this module usable from non-request contexts
  // (e.g. seed scripts) where next/headers throws.
  let isDraft = false;
  try {
    const { draftMode } = await import('next/headers');
    isDraft = (await draftMode()).isEnabled;
  } catch {
    // Not in a request context — leave isDraft false.
  }

  const query = {
    locale: options.locale,
    status: isDraft ? 'draft' : undefined,
    ...options.query,
  };
  const qsString = qs.stringify(query, { encodeValuesOnly: true });
  const url = `${STRAPI_API}${path}?${qsString}`;

  const res = await fetch(url, {
    // Draft requests must bypass the Next data cache so editors see
    // the latest unpublished content immediately.
    cache: isDraft ? 'no-store' : (options.cache ?? "no-store"),
    next: options.revalidate && !isDraft ? { revalidate: options.revalidate } : undefined,
  });

  if (!res.ok) {
    throw new Error(`Strapi fetch failed: ${res.status} ${res.statusText} for ${url}`);
  }
  return res.json();
}

// ---------------------------------------------------------------------------
// Convenience helpers
// ---------------------------------------------------------------------------

export async function getHomepage(locale: Locale) {
  const data = await strapiFetch<{ data: HomepageEntry[] }>("/pages", {
    locale,
    query: {
      filters: { slug: { $eq: "/" } },
      populate: {
        seo: { populate: "*" },
        blocks: {
          on: {
            "blocks.hero": {
              populate: {
                image: true,
                video_bg: true,
                primary_cta: { populate: { link: true } },
                secondary_cta: { populate: { link: true } },
              },
            },
            "blocks.stat-callout": {
              populate: { icon: true, link_to_source: true },
            },
            "blocks.value-pillars": {
              populate: { pillars: { populate: { icon: true, link: true } } },
            },
            "blocks.program-grid": {
              populate: { programs: { populate: { hero_image: true } } },
            },
            "blocks.testimonial-carousel": {
              populate: {
                testimonials: { populate: { portrait: true } },
                filter_by_program: true,
              },
            },
            "blocks.video-embed": { populate: { video: true } },
            "blocks.cta-group": {
              populate: {
                ctas: { populate: { link: true } },
                background_image: true,
              },
            },
            "blocks.lead-form": { populate: { form_config: true } },
            "blocks.two-column": {
              populate: {
                media: { populate: { image: true, video: true } },
                cta: { populate: { link: true } },
              },
            },
            "blocks.coach-grid": {
              populate: { coaches: { populate: { photo: true } } },
            },
            "blocks.related-links": {
              populate: { links: { populate: { link: true, image: true } } },
            },
            "blocks.rich-text": { populate: "*" },
            "blocks.schedule-widget": { populate: { program: true } },
            "blocks.faq-accordion": { populate: { items: true } },
            "blocks.expert-opinions": {
              populate: { experts: { populate: { expert_photo: true } } },
            },
            "blocks.course-details": { populate: { daily_schedule: true } },
            "blocks.feature-panel": {
              populate: {
                image: true,
                overlay_cta: { populate: { link: true } },
                primary_cta: { populate: { link: true } },
                secondary_cta: { populate: { link: true } },
              },
            },
            "blocks.benefit-grid": {
              populate: { benefits: { populate: { icon: true } } },
            },
            "blocks.syllabus-accordion": {
              populate: { days: { populate: { segments: true } } },
            },
            "blocks.press-archive": {
              populate: { filter_by_tag: true },
              // Note: the actual article list is fetched separately at render
              // time via getArticlesByKind(block.filter_by_kind, locale, block.items_per_page).
              // Populate here only carries the filter config + chrome.
            },
            "blocks.seminar-catalog": {
              populate: {
                parent_program: { populate: { hero_image: true } },
              },
              // Note: seminar list is fetched separately via
              // getSeminarsByParent(block.parent_program.slug, block.filter_by_kind, locale).
            },
            "blocks.legal-text": {
              populate: { legal_content: true },
            },
            "blocks.impressum": {
              populate: { impressum: true },
            },
            "blocks.subscription-features": {
              populate: {
                pricing: true,
                features: true,
                cta: { populate: { link: true } },
                secondary_cta: { populate: { link: true } },
              },
            },
            "blocks.b2b-marquee": {
              populate: {
                cards: {
                  populate: {
                    cta: { populate: { link: true } },
                    badge_image: true,
                  },
                },
              },
            },
            "blocks.section-card-grid": {
              populate: {
                cards: { populate: { link: true, image: true } },
              },
            },
            "blocks.course-summary": { populate: "*" },
            "blocks.faculty-grid": {
              populate: { leaders: { populate: { photo: true } } },
            },
            "blocks.question-callout": { populate: "*" },
            "blocks.office-locator": { populate: { offices: true } },
          },
        },
      },
    },
  });
  return data.data?.[0] ?? null;
}

// ---------------------------------------------------------------------------
// Helpers for the dynamic-list blocks (press-archive, seminar-catalog).
// These blocks don't populate the list inline (would be expensive on every page).
// Instead, the page render fetches the list via these helpers using the block's
// filter config.
// ---------------------------------------------------------------------------

export async function getArticlesByKind(
  kind: string,
  locale: Locale,
  pageSize: number = 10,
  page: number = 1,
) {
  const filters: Record<string, unknown> = {};
  if (kind && kind !== "all") filters.kind = { $eq: kind };
  const data = await strapiFetch<{ data: ArticleEntry[]; meta: PaginationMeta }>("/articles", {
    locale,
    query: {
      filters,
      pagination: { pageSize, page },
      sort: ["published_at_override:desc", "createdAt:desc"],
      populate: { hero_image: true },
    },
  });
  return { items: data.data ?? [], meta: data.meta };
}

export async function getSeminarsByParent(
  parentProgramSlug: string,
  kind: string,
  locale: Locale,
  pageSize: number = 9,
  page: number = 1,
) {
  const filters: Record<string, unknown> = {
    parent_program: { slug: { $eq: parentProgramSlug } },
  };
  if (kind && kind !== "all") filters.kind = { $eq: kind };
  const data = await strapiFetch<{ data: SeminarInstanceEntry[]; meta: PaginationMeta }>(
    "/seminar-instances",
    {
      locale,
      query: {
        filters,
        pagination: { pageSize, page },
        sort: ["title:asc"],
        populate: { hero_image: true },
      },
    },
  );
  return { items: data.data ?? [], meta: data.meta };
}

export type PaginationMeta = {
  pagination?: { page: number; pageSize: number; pageCount: number; total: number };
};

export type ArticleEntry = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  kind: string;
  summary?: string;
  external_publication?: string;
  external_url?: string;
  published_at_override?: string;
  hero_image?: Media;
};

export type SeminarInstanceEntry = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  kind: string;
  summary?: string;
  session_count?: number;
  hero_image?: Media;
};

export async function getFeaturedTestimonials(locale: Locale, max: number = 6) {
  const data = await strapiFetch<{ data: TestimonialEntry[] }>("/testimonials", {
    locale,
    query: {
      filters: { featured: { $eq: true } },
      pagination: { pageSize: max },
      populate: { portrait: true },
    },
  });
  return data.data ?? [];
}

// Look up a Page by its slug (e.g. '/advanced-programs', '/subscription').
// Returns null if no entry matches. Used by the [...slug] catch-all route.
export async function getPageBySlug(slug: string, locale: Locale) {
  const data = await strapiFetch<{ data: HomepageEntry[] }>("/pages", {
    locale,
    query: {
      filters: { slug: { $eq: slug } },
      populate: {
        seo: { populate: "*" },
        blocks: {
          on: {
            "blocks.hero": { populate: { image: true, video_bg: true, primary_cta: { populate: { link: true } }, secondary_cta: { populate: { link: true } } } },
            "blocks.stat-callout": { populate: { icon: true, link_to_source: true } },
            "blocks.value-pillars": { populate: { pillars: { populate: { icon: true, link: true } } } },
            "blocks.program-grid": { populate: { programs: { populate: { hero_image: true } } } },
            "blocks.testimonial-carousel": { populate: { testimonials: { populate: { portrait: true } }, filter_by_program: true } },
            "blocks.video-embed": { populate: { video: true } },
            "blocks.cta-group": { populate: { ctas: { populate: { link: true } }, background_image: true } },
            "blocks.lead-form": { populate: { form_config: true } },
            "blocks.two-column": { populate: { media: { populate: { image: true, video: true } }, cta: { populate: { link: true } } } },
            "blocks.coach-grid": { populate: { coaches: { populate: { photo: true } } } },
            "blocks.related-links": { populate: { links: { populate: { link: true, image: true } } } },
            "blocks.rich-text": { populate: "*" },
            "blocks.faq-accordion": { populate: { items: true } },
            "blocks.expert-opinions": { populate: { experts: { populate: { expert_photo: true } } } },
            "blocks.schedule-widget": { populate: { program: true } },
            "blocks.course-details": { populate: { daily_schedule: true } },
            "blocks.feature-panel": { populate: { image: true, overlay_cta: { populate: { link: true } }, primary_cta: { populate: { link: true } }, secondary_cta: { populate: { link: true } } } },
            "blocks.benefit-grid": { populate: { benefits: { populate: { icon: true } } } },
            "blocks.syllabus-accordion": { populate: { days: { populate: { segments: true } } } },
            "blocks.press-archive": { populate: { filter_by_tag: true } },
            "blocks.seminar-catalog": { populate: { parent_program: { populate: { hero_image: true } } } },
            "blocks.legal-text": { populate: { legal_content: true } },
            "blocks.impressum": { populate: { impressum: true } },
            "blocks.subscription-features": { populate: { pricing: true, features: true, cta: { populate: { link: true } }, secondary_cta: { populate: { link: true } } } },
            "blocks.b2b-marquee": { populate: { cards: { populate: { cta: { populate: { link: true } }, badge_image: true } } } },
            "blocks.section-card-grid": { populate: { cards: { populate: { link: true, image: true } } } },
            "blocks.course-summary": { populate: "*" },
            "blocks.faculty-grid": { populate: { leaders: { populate: { photo: true } } } },
            "blocks.question-callout": { populate: "*" },
            "blocks.office-locator": { populate: { offices: true } },
          },
        },
      },
    },
  });
  return data.data?.[0] ?? null;
}

export async function getProgram(slug: string, locale: Locale) {
  const data = await strapiFetch<{ data: ProgramEntry[] }>("/programs", {
    locale,
    query: {
      filters: { slug: { $eq: slug } },
      populate: {
        hero_image: true,
        hero_image_override: true,
        intro_video: true,
        outcomes: true,
        pricing: true,
        coaches: { populate: { photo: true } },
        testimonials: { populate: { portrait: true } },
        seo: { populate: "*" },
      },
    },
  });
  return data.data?.[0] ?? null;
}

export async function getGlobalSettings() {
  const data = await strapiFetch<{ data: GlobalSettingsEntry }>("/global-setting", {
    locale: "en",
    query: {
      populate: {
        brand_colours: true,
        default_og_image: true,
        vanto_group: { populate: { award_logo: true } },
      },
    },
  });
  return data.data ?? null;
}

export async function getSiteNavigation(locale: Locale) {
  const data = await strapiFetch<{ data: SiteNavigationEntry }>("/site-navigation", {
    locale,
    query: {
      // populate=* picks up JSON fields (footer_columns, also_of_interest)
      // alongside the component fields.
      populate: {
        header_links: true,
        header_cta: { populate: { link: true } },
        footer_legal_links: true,
        social_links: true,
        footer_columns: true,
        also_of_interest: true,
      },
    },
  });
  return data.data ?? null;
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type HomepageEntry = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  page_kind: string;
  blocks: PageBlock[];
  seo?: SeoComponent;
};

export type ProgramEntry = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  category: string;
  summary?: string;
  description?: unknown;
  outcomes?: { id: number; text: string }[];
  duration_text?: string;
  hero_image?: Media;
  hero_image_override?: Media | null;
  intro_video?: { wistia_id: string; title?: string } | null;
  pricing?: { amount: number; currency: string; period: string; package_session_count?: number; fine_print?: string } | null;
  coaches?: CoachEntry[];
  testimonials?: TestimonialEntry[];
  seo?: SeoComponent;
};

export type CoachEntry = {
  id: number;
  documentId: string;
  name: string;
  title?: string;
  bio?: unknown;
  photo?: Media;
  specializations?: { name: string }[];
};

export type TestimonialEntry = {
  id: number;
  documentId: string;
  quote: string;
  attribution_name: string;
  attribution_title?: string;
  attribution_location?: string;
  portrait?: Media;
  featured: boolean;
};

export type Media = {
  id: number;
  url: string;
  alternativeText?: string;
  width?: number;
  height?: number;
  formats?: {
    thumbnail?: { url: string; width: number; height: number };
    small?: { url: string; width: number; height: number };
    medium?: { url: string; width: number; height: number };
    large?: { url: string; width: number; height: number };
  };
};

export type SeoComponent = {
  meta_title?: string;
  meta_description?: string;
  og_image_override?: Media;
  canonical_url?: string;
  robots?: string;
};

export type GlobalSettingsEntry = {
  brand_statistic_main_figure: string;
  brand_statistic_main_description: string;
  brand_statistic_secondary_figure: string;
  brand_statistic_secondary_description: string;
  brand_colours?: { name: string; hex: string }[];
  default_og_image?: Media;
  vanto_group?: { headline: string; body?: string };
};

export type SiteNavigationEntry = {
  header_links?: LinkComponent[];
  header_cta?: { link: LinkComponent; style?: string };
  show_cart: boolean;
  footer_columns?: { heading: string; links: { label: string; href: string }[] }[];
  footer_legal_links?: LinkComponent[];
  social_links?: LinkComponent[];
  also_of_interest?: { label: string; href: string }[];
  copyright_text?: string;
  language_switcher_label: string;
  regional_phone?: string;
};

export type LinkComponent = {
  label: string;
  kind: string;
  external_url?: string;
  anchor_id?: string;
  open_in_new_tab?: boolean;
};

export type PageBlock =
  | (BaseBlock<"blocks.hero"> & {
      eyebrow?: string;
      headline: string;
      subheading?: string;
      image?: Media;
      image_focal_point?: string;
      variant: string;
      video_bg?: { wistia_id?: string; external_url?: string; title?: string };
      primary_cta?: { link: LinkComponent; style?: string; size?: string; experiment_key?: string };
      secondary_cta?: { link: LinkComponent; style?: string; size?: string };
    })
  | (BaseBlock<"blocks.stat-callout"> & {
      pull_from_global: boolean;
      global_key?: "main" | "secondary";
      figure?: string;
      description?: string;
      source_note?: string;
    })
  | (BaseBlock<"blocks.value-pillars"> & {
      heading?: string;
      intro?: string;
      pillars: { id: number; icon?: Media; heading: string; description: string }[];
    })
  | (BaseBlock<"blocks.program-grid"> & {
      heading?: string;
      intro?: string;
      programs: ProgramEntry[];
      layout: "grid-3" | "grid-2" | "list";
      show_descriptions: boolean;
      show_cta_per_card: boolean;
    })
  | (BaseBlock<"blocks.testimonial-carousel"> & {
      heading?: string;
      selection_mode: string;
      testimonials?: TestimonialEntry[];
      filter_by_program?: ProgramEntry;
      max_items: number;
      autoplay: boolean;
      autoplay_interval_ms: number;
    })
  | (BaseBlock<"blocks.cta-group"> & {
      heading?: string;
      subheading?: string;
      ctas: { id: number; link: LinkComponent; style?: string; size?: string }[];
      background_style: string;
      background_image?: Media;
    })
  | (BaseBlock<"blocks.video-embed"> & {
      video: { wistia_id: string };
      caption?: string;
      aspect_ratio: string;
    })
  | (BaseBlock<"blocks.two-column"> & {
      media_position: "left" | "right";
      media: { image?: Media; alt_text?: string };
      heading: string;
      body: unknown;
      cta?: { link: LinkComponent; style?: string };
      background_style: string;
    })
  | (BaseBlock<"blocks.coach-grid"> & {
      heading?: string;
      intro?: string;
      coaches?: CoachEntry[];
      max_items: number;
    })
  | (BaseBlock<"blocks.related-links"> & {
      heading: string;
      intro?: string;
      display_mode: string;
      links: { id: number; link: LinkComponent; heading: string; description?: string; image?: Media }[];
    })
  | (BaseBlock<"blocks.b2b-marquee"> & {
      background_style: "dark-purple" | "navy" | "teal";
      left_heading: string;
      left_subheading?: string;
      cards: {
        id: number;
        heading: string;
        body: unknown;
        cta?: { link: LinkComponent; style?: string; size?: string };
        badge_text?: string;
        badge_image?: Media;
      }[];
    })
  | (BaseBlock<"blocks.rich-text"> & {
      body: unknown;
      width: string;
      align: string;
    })
  | (BaseBlock<"blocks.faq-accordion"> & {
      heading?: string;
      items: { id: number; question: string; answer: unknown }[];
    })
  | (BaseBlock<"blocks.expert-opinions"> & {
      heading: string;
      intro?: string;
      experts: { id: number; expert_name: string; expert_title?: string; expert_institution?: string; quote: string }[];
    })
  | (BaseBlock<"blocks.schedule-widget"> & {
      program: ProgramEntry;
      heading: string;
      max_results: number;
      empty_state_message: unknown;
    })
  | (BaseBlock<"blocks.course-details"> & {
      heading: string;
      duration_text: string;
      daily_schedule?: { id: number; day_label: string; start_time?: string; end_time?: string; summary?: string }[];
      prerequisites?: unknown;
      what_to_bring?: unknown;
      language_of_instruction?: string;
    })
  | (BaseBlock<"blocks.feature-panel"> & {
      background_style: "violet" | "navy" | "muted";
      image: Media;
      image_position: "left" | "right";
      overlay_title: string;
      overlay_tagline?: string;
      overlay_cta?: { link: LinkComponent; style?: string; size?: string };
      body: unknown;
      primary_cta?: { link: LinkComponent; style?: string };
      secondary_cta?: { link: LinkComponent; style?: string };
    })
  | (BaseBlock<"blocks.benefit-grid"> & {
      heading?: string;
      intro?: string;
      layout: "grid-3" | "grid-2" | "grid-4";
      benefits: { id: number; icon?: Media; heading: string; description: string }[];
    })
  | (BaseBlock<"blocks.syllabus-accordion"> & {
      heading?: string;
      intro?: string;
      default_expanded: "none" | "first" | "all";
      days: {
        id: number;
        day_label: string;
        summary?: string;
        segments: { id: number; label?: string; title: string; description: unknown }[];
      }[];
    })
  | (BaseBlock<"blocks.press-archive"> & {
      heading?: string;
      intro?: string;
      filter_by_kind: string;
      items_per_page: number;
      show_source_publication: boolean;
      show_hero_thumbnail: boolean;
      archive_link_label?: string;
      archive_link_url?: string;
      articles?: {
        id: number;
        title: string;
        slug: string;
        kind: string;
        summary?: string;
        external_publication?: string;
        external_url?: string;
        published_at_override?: string;
        hero_image?: Media;
      }[];
    })
  | (BaseBlock<"blocks.seminar-catalog"> & {
      heading?: string;
      intro?: string;
      parent_program?: { id: number; title: string; slug: string };
      filter_by_kind: string;
      items_per_page: number;
      layout: "grid-3" | "grid-2" | "list";
      seminars?: { id: number; title: string; slug: string; kind: string; summary?: string; hero_image?: Media }[];
    })
  | (BaseBlock<"blocks.legal-text"> & {
      show_effective_date: boolean;
      show_legal_owner: boolean;
      render_anchored_sections: boolean;
      legal_content?: {
        id: number;
        title: string;
        body: unknown;
        effective_date?: string;
        legal_owner?: string;
        kind: string;
      };
    })
  | (BaseBlock<"blocks.impressum"> & {
      heading_override?: string;
      show_effective_date: boolean;
      impressum?: {
        id: number;
        legal_entity_name: string;
        street_address_line_1: string;
        street_address_line_2?: string;
        postal_code: string;
        city: string;
        country_code: string;
        phone: string;
        email: string;
        commercial_register_number?: string;
        commercial_register_court?: string;
        vat_id?: string;
        managing_directors?: { name: string; role?: string }[];
        responsible_for_content?: string;
        additional_disclosure?: unknown;
        effective_date?: string;
      };
    })
  | (BaseBlock<"blocks.subscription-features"> & {
      heading: string;
      intro?: string;
      pricing: {
        amount: number;
        currency: string;
        period: string;
        package_session_count?: number;
        fine_print?: string;
      };
      features: { id: number; text: string }[];
      payment_terms?: string;
      cta: { link: LinkComponent; style?: string; size?: string };
      secondary_cta?: { link: LinkComponent; style?: string };
    })
  | (BaseBlock<"blocks.section-card-grid"> & {
      heading?: string;
      intro?: string;
      cards: {
        id: number;
        link: LinkComponent;
        heading: string;
        description?: string;
        image?: Media;
      }[];
    })
  | (BaseBlock<"blocks.course-summary"> & {
      heading: string;
      body?: unknown;
      outcomes_heading?: string;
      outcomes?: string[] | null;
      schedule_heading?: string;
      schedule_text?: unknown;
      leaders_heading?: string;
      leaders_text?: unknown;
      additional_info_heading?: string;
      additional_info_text?: unknown;
    })
  | (BaseBlock<"blocks.faculty-grid"> & {
      heading?: string;
      intro?: string;
      selection_mode: "manual" | "all-active";
      leaders?: LeaderEntry[];
      max_items: number;
    })
  | (BaseBlock<"blocks.question-callout"> & {
      question: string;
      body?: unknown;
      background_style: "limestone" | "dust-purple" | "default";
      alignment: "center" | "left";
    })
  | (BaseBlock<"blocks.office-locator"> & {
      heading?: string;
      intro?: string;
      layout: "accordion-by-region" | "filterable-list";
      offices?: OfficeEntry[];
    });

export type LeaderEntry = {
  id: number;
  name: string;
  slug: string;
  title?: string;
  bio?: unknown;
  photo?: Media;
  active: boolean;
  sort_order: number;
};

export type OfficeEntry = {
  id: number;
  name: string;
  slug: string;
  region: string;
  country?: string;
  address?: string;
  phone?: string;
  email?: string;
  website_url?: string;
  active: boolean;
  sort_order: number;
};

type BaseBlock<TName extends string> = {
  __component: TName;
  id: number;
};

export function mediaUrl(media: Media | undefined | null): string | null {
  if (!media?.url) return null;
  return media.url.startsWith("http") ? media.url : `${STRAPI_PUBLIC}${media.url}`;
}
