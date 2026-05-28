// Landmark Worldwide content model — TypeScript types
//
// Mirrors the Strapi v5 schemas in ../strapi/src/. The Next.js App Router
// frontend consumes Strapi via the REST or GraphQL API; these interfaces
// describe the shape returned when entries are fetched with relations and
// components populated.
//
// Source of truth: the Strapi schema.json files. If these types and the
// schemas diverge, the schemas are authoritative for Strapi config; update
// these types to match.
//
// Strapi v5 response shape is flat (no `attributes` envelope). Each entry
// has `id`, `documentId`, `createdAt`, `updatedAt`, `publishedAt`, `locale`,
// and the attribute fields directly on the root object.

// ---------------------------------------------------------------------------
// Locales
// ---------------------------------------------------------------------------

export type Locale =
  | "en"      // United States (default)
  | "en-GB"   // United Kingdom
  | "en-CA"   // Canada (English)
  | "en-AU"   // Australia
  | "en-NZ"   // New Zealand
  | "en-IN"   // India
  | "en-SG"   // Singapore
  | "en-ZA"   // South Africa
  | "en-KE"   // Kenya
  | "fr-CA"   // Canada (Français)
  | "fr-FR"   // France
  | "de-DE"   // Germany
  | "da-DK"   // Denmark
  | "ja-JP"   // Japan
  | "th-TH"   // Thailand
  | "es-MX"   // Mexico / Colombia
  | "es-US"   // US (Español)
  | "pt-BR"   // Brazil
  | "zh-HK"   // Hong Kong
  | "tr-TR"   // Turkey
  | "ko-KR"   // South Korea
  | "it-IT"   // Italy (pending TLS)
  | "nl-NL"   // Netherlands (pending TLS)
  | "sv-SE";  // Sweden (pending TLS)

export const DEFAULT_LOCALE: Locale = "en";

// ---------------------------------------------------------------------------
// Strapi envelope
// ---------------------------------------------------------------------------

export type StrapiID = number;
export type StrapiDocumentID = string;

export interface StrapiBase {
  id: StrapiID;
  documentId: StrapiDocumentID;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  locale: Locale;
}

export interface StrapiCollection<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiSingle<T> {
  data: T;
  meta: Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// Media
// ---------------------------------------------------------------------------

export interface MediaFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  url: string;
}

export interface Media {
  id: StrapiID;
  documentId: StrapiDocumentID;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number | null;
  height: number | null;
  formats: {
    thumbnail?: MediaFormat;
    small?: MediaFormat;
    medium?: MediaFormat;
    large?: MediaFormat;
  } | null;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Strapi Blocks (rich text) — minimal shape, see Strapi docs for full schema
// ---------------------------------------------------------------------------

export type BlocksNode = {
  type: string;
  children: Array<BlocksNode | { type: "text"; text: string; bold?: boolean; italic?: boolean; underline?: boolean }>;
  [key: string]: unknown;
};

export type RichTextBlocks = BlocksNode[];

// ---------------------------------------------------------------------------
// Shared components
// ---------------------------------------------------------------------------

export interface SharedSEO {
  meta_title?: string;
  meta_description?: string;
  og_image_override?: Media | null;
  canonical_url?: string;
  robots: "index,follow" | "noindex,follow" | "noindex,nofollow";
  structured_data_type: "none" | "Organization" | "Article" | "Course" | "Event" | "FAQPage" | "Person";
}

export type LinkKind = "internal-page" | "internal-program" | "external" | "anchor" | "email" | "tel";

export interface SharedLink {
  id: number;
  label: string;
  kind: LinkKind;
  internal_page?: Page | null;
  internal_program?: Program | null;
  external_url?: string;
  anchor_id?: string;
  email?: string;
  phone?: string;
  open_in_new_tab: boolean;
  rel_nofollow: boolean;
}

export interface SharedCtaButton {
  id: number;
  link: SharedLink;
  style: "primary" | "secondary" | "tertiary" | "text";
  size: "sm" | "md" | "lg";
  icon?: string;
  experiment_key?: string;
}

export interface SharedMedia {
  id: number;
  kind: "image" | "wistia-video";
  image?: Media | null;
  video?: SharedWistiaVideo | null;
  alt_text: string;
  is_decorative: boolean;
  caption?: string;
}

export interface SharedWistiaVideo {
  id: number;
  wistia_id: string;
  poster_override?: Media | null;
  title?: string;
  duration_seconds?: number;
}

export interface SharedPillar {
  id: number;
  icon: Media;
  heading: string;
  description: string;
  link?: SharedLink | null;
}

export interface SharedOutcome {
  id: number;
  text: string;
  icon?: string;
}

export type Currency =
  | "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "NZD" | "INR" | "SGD" | "ZAR"
  | "BRL" | "HKD" | "KES" | "TRY" | "KRW" | "JPY" | "THB" | "MXN" | "DKK" | "SEK";

export interface SharedPricing {
  id: number;
  amount: number;
  currency: Currency;
  period: "one-time" | "per-session" | "per-month" | "per-year" | "package";
  package_session_count?: number;
  fine_print?: string;
}

export interface SharedScheduleDay {
  id: number;
  day_label: string;
  start_time?: string;
  end_time?: string;
  summary?: string;
}

export interface SharedFaqItem {
  id: number;
  question: string;
  answer: RichTextBlocks;
  include_in_schema_org: boolean;
}

export interface SharedLinkCard {
  id: number;
  link: SharedLink;
  heading: string;
  description?: string;
  image?: Media | null;
}

export interface SharedVantoCredibility {
  id: number;
  headline: string;
  body?: string;
  award_logo?: Media | null;
  external_link?: SharedLink | null;
}

export interface SharedBrandColour {
  id: number;
  name: string;
  hex: string;
  usage_note?: string;
}

// ---------------------------------------------------------------------------
// Block components (dynamic zone members)
// ---------------------------------------------------------------------------

type BlockBase<TName extends string> = {
  id: number;
  __component: TName;
};

export type BlockHero = BlockBase<"blocks.hero"> & {
  eyebrow?: string;
  headline: string;
  subheading?: string;
  image: Media;
  image_focal_point: "center" | "top" | "bottom" | "left" | "right";
  primary_cta?: SharedCtaButton | null;
  secondary_cta?: SharedCtaButton | null;
  variant: "default" | "video-bg" | "left-aligned" | "minimal";
  video_bg?: SharedWistiaVideo | null;
};

export type BlockStatCallout = BlockBase<"blocks.stat-callout"> & {
  pull_from_global: boolean;
  global_key?: "main" | "secondary";
  figure?: string;
  description?: string;
  icon?: Media | null;
  source_note?: string;
  link_to_source?: SharedLink | null;
};

export type BlockValuePillars = BlockBase<"blocks.value-pillars"> & {
  heading?: string;
  intro?: string;
  pillars: [SharedPillar, SharedPillar, SharedPillar];
};

export type BlockProgramGrid = BlockBase<"blocks.program-grid"> & {
  heading?: string;
  intro?: string;
  programs: Program[];
  layout: "grid-3" | "grid-2" | "list";
  show_descriptions: boolean;
  show_cta_per_card: boolean;
};

export type BlockTestimonialCarousel = BlockBase<"blocks.testimonial-carousel"> & {
  heading?: string;
  selection_mode: "manual" | "auto-by-program" | "auto-featured";
  testimonials?: Testimonial[];
  filter_by_program?: Program | null;
  max_items: number;
  autoplay: boolean;
  autoplay_interval_ms: number;
};

export type BlockVideoEmbed = BlockBase<"blocks.video-embed"> & {
  video: SharedWistiaVideo;
  caption?: string;
  aspect_ratio: "16:9" | "4:3" | "1:1";
  transcript?: RichTextBlocks;
};

export type BlockCtaGroup = BlockBase<"blocks.cta-group"> & {
  heading?: string;
  subheading?: string;
  ctas: SharedCtaButton[];
  background_style: "default" | "accent" | "muted" | "image";
  background_image?: Media | null;
};

export type BlockLeadForm = BlockBase<"blocks.lead-form"> & {
  heading: string;
  subheading?: string;
  form_config: LeadFormConfig;
  success_message: RichTextBlocks;
  consent_text: RichTextBlocks;
  submit_destination: "default-esp" | "hubspot" | "marketo" | "webhook";
  webhook_url?: string;
};

export type BlockTwoColumn = BlockBase<"blocks.two-column"> & {
  media_position: "left" | "right";
  media: SharedMedia;
  heading: string;
  body: RichTextBlocks;
  cta?: SharedCtaButton | null;
  background_style: "default" | "muted";
};

export type BlockCoachGrid = BlockBase<"blocks.coach-grid"> & {
  heading?: string;
  intro?: string;
  selection_mode: "manual" | "by-specialization" | "all-active";
  coaches?: Coach[];
  specialization?: Tag | null;
  max_items: number;
};

export type BlockCourseDetails = BlockBase<"blocks.course-details"> & {
  heading: string;
  duration_text: string;
  daily_schedule?: SharedScheduleDay[];
  prerequisites?: RichTextBlocks;
  what_to_bring?: RichTextBlocks;
  language_of_instruction?: string;
};

export type BlockRelatedLinks = BlockBase<"blocks.related-links"> & {
  heading: string;
  display_mode: "cards" | "bullets" | "inline-pills";
  links: SharedLinkCard[];
};

export type BlockRichText = BlockBase<"blocks.rich-text"> & {
  body: RichTextBlocks;
  width: "narrow" | "default" | "wide";
  align: "left" | "center";
};

export type BlockScheduleWidget = BlockBase<"blocks.schedule-widget"> & {
  program: Program;
  heading: string;
  max_results: number;
  region_filter?: string;
  empty_state_message: RichTextBlocks;
};

export type BlockFaqAccordion = BlockBase<"blocks.faq-accordion"> & {
  heading?: string;
  items: SharedFaqItem[];
};

export type BlockExpertOpinions = BlockBase<"blocks.expert-opinions"> & {
  heading: string;
  intro?: string;
  experts: ExpertOpinion[];
};

// Discriminated union of all blocks allowed in a Page or Program dynamic zone.
// Narrow by __component to access block-specific fields.
export type PageBlock =
  | BlockHero
  | BlockStatCallout
  | BlockValuePillars
  | BlockProgramGrid
  | BlockTestimonialCarousel
  | BlockVideoEmbed
  | BlockCtaGroup
  | BlockLeadForm
  | BlockTwoColumn
  | BlockCoachGrid
  | BlockCourseDetails
  | BlockRelatedLinks
  | BlockRichText
  | BlockScheduleWidget
  | BlockFaqAccordion
  | BlockExpertOpinions;

// Subset allowed in Program.additional_blocks (hero is excluded — program has its own structured hero).
export type ProgramAdditionalBlock = Exclude<PageBlock, BlockHero>;

// ---------------------------------------------------------------------------
// Content types
// ---------------------------------------------------------------------------

export type PageKind =
  | "home"
  | "about"
  | "newsroom"
  | "research"
  | "resources"
  | "vanto"
  | "legal"
  | "generic";

export interface Page extends StrapiBase {
  title: string;
  slug: string;
  page_kind: PageKind;
  seo?: SharedSEO | null;
  parent?: Page | null;
  children?: Page[];
  blocks: PageBlock[];
}

export type ProgramCategory =
  | "forum"
  | "advanced"
  | "communication"
  | "leadership"
  | "coaching"
  | "other";

export interface Program extends StrapiBase {
  title: string;
  slug: string;
  category: ProgramCategory;
  summary?: string;
  description?: RichTextBlocks;
  outcomes?: SharedOutcome[];
  duration_text?: string;
  hero_image?: Media | null;
  hero_image_override?: Media | null;
  intro_video?: SharedWistiaVideo | null;
  lead_form_enabled: boolean;
  lead_form_config?: LeadFormConfig | null;
  coaches?: Coach[];
  testimonials?: Testimonial[];
  related_programs?: Program[];
  ec_program_id?: string;
  pricing?: SharedPricing | null;
  seo?: SharedSEO | null;
  additional_blocks?: ProgramAdditionalBlock[];
}

export interface Coach extends StrapiBase {
  name: string;
  slug: string;
  title?: string;
  bio?: RichTextBlocks;
  photo: Media;
  timezone?: string;
  specializations?: Tag[];
  programs?: Program[];
  active: boolean;
  seo?: SharedSEO | null;
}

export interface Testimonial extends StrapiBase {
  quote: string;
  attribution_name: string;
  attribution_title?: string;
  attribution_location?: string;
  portrait?: Media | null;
  program?: Program | null;
  featured: boolean;
  source_locale?: Locale;
}

export type ArticleKind = "newsroom" | "research" | "story" | "press-release";

export interface Article extends StrapiBase {
  title: string;
  slug: string;
  kind: ArticleKind;
  summary?: string;
  body: RichTextBlocks;
  hero_image?: Media | null;
  author_name?: string;
  external_publication?: string;
  external_url?: string;
  published_at_override?: string;
  tags?: Tag[];
  seo?: SharedSEO | null;
}

export type ResourceKind = "pdf" | "audio" | "video" | "external-link";

export interface Resource extends StrapiBase {
  title: string;
  slug: string;
  kind: ResourceKind;
  description?: string;
  file?: Media | null;
  external_url?: string;
  thumbnail?: Media | null;
  gated: boolean;
  tags?: Tag[];
}

export interface Center extends StrapiBase {
  name: string;
  slug: string;
  region_code: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  postal_code?: string;
  country_code: string;
  phone?: string;
  email?: string;
  hours?: RichTextBlocks;
  directions_note?: string;
  latitude?: number;
  longitude?: number;
  photo?: Media | null;
}

export interface ExpertOpinion extends StrapiBase {
  expert_name: string;
  expert_title?: string;
  expert_institution?: string;
  quote: string;
  credential_url?: string;
  expert_photo?: Media | null;
}

export type LegalContentKind =
  | "terms-of-service"
  | "privacy-policy"
  | "cookie-policy"
  | "gdpr-notice"
  | "regional-disclaimer"
  | "accessibility-statement"
  | "other";

export interface LegalContent extends StrapiBase {
  title: string;
  slug: string;
  kind: LegalContentKind;
  body: RichTextBlocks;
  effective_date: string;
  legal_owner: string;
  review_required_by?: string;
}

export interface Tag extends StrapiBase {
  name: string;
  slug: string;
  scope: "coach-specialization" | "article-category" | "resource-category" | "general";
  description?: string;
}

export interface LeadFormConfig {
  id: StrapiID;
  documentId: StrapiDocumentID;
  name: string;
  include_name: boolean;
  include_email: boolean;
  include_phone: boolean;
  include_country: boolean;
  include_timezone: boolean;
  include_interests: boolean;
  interest_options?: Array<{ value: string; label_i18n_key: string }>;
  include_custom_message: boolean;
  require_phone: boolean;
  require_country: boolean;
}

// Single types (one entry total / one per locale)

export interface GlobalSettings {
  id: StrapiID;
  documentId: StrapiDocumentID;
  brand_statistic_main_figure: string;
  brand_statistic_main_description: string;
  brand_statistic_secondary_figure: string;
  brand_statistic_secondary_description: string;
  brand_colours?: SharedBrandColour[];
  default_og_image: Media;
  default_favicon?: Media | null;
  wistia_account_id?: string;
  ec_api_base_url?: string;
  ec_api_timeout_ms: number;
  search_provider: "algolia" | "meilisearch" | "none";
  algolia_app_id?: string;
  algolia_search_only_key?: string;
  meilisearch_host?: string;
  meilisearch_search_key?: string;
  growthbook_client_key?: string;
  vanto_group?: SharedVantoCredibility | null;
}

export interface FooterColumn {
  heading: string;
  links: SharedLink[];
}

export interface SiteNavigation extends StrapiBase {
  header_links: SharedLink[];
  header_cta?: SharedCtaButton | null;
  show_cart: boolean;
  footer_columns: FooterColumn[];
  footer_legal_links: SharedLink[];
  social_links: SharedLink[];
  copyright_text?: string;
  language_switcher_label: string;
  regional_phone?: string;
  regional_email?: string;
}

// ---------------------------------------------------------------------------
// Narrowing helpers
// ---------------------------------------------------------------------------

export function isBlock<TName extends PageBlock["__component"]>(
  block: PageBlock,
  name: TName,
): block is Extract<PageBlock, { __component: TName }> {
  return block.__component === name;
}
