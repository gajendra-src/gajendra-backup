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
  const query = {
    locale: options.locale,
    ...options.query,
  };
  const qsString = qs.stringify(query, { encodeValuesOnly: true });
  const url = `${STRAPI_API}${path}?${qsString}`;

  const res = await fetch(url, {
    cache: options.cache ?? "no-store",
    next: options.revalidate ? { revalidate: options.revalidate } : undefined,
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
          },
        },
      },
    },
  });
  return data.data?.[0] ?? null;
}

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
      populate: {
        header_links: true,
        header_cta: { populate: { link: true } },
        footer_legal_links: true,
        social_links: true,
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
      image: Media;
      image_focal_point: string;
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
      display_mode: string;
      links: { id: number; link: LinkComponent; heading: string; description?: string; image?: Media }[];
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
    });

type BaseBlock<TName extends string> = {
  __component: TName;
  id: number;
};

export function mediaUrl(media: Media | undefined | null): string | null {
  if (!media?.url) return null;
  return media.url.startsWith("http") ? media.url : `${STRAPI_PUBLIC}${media.url}`;
}
