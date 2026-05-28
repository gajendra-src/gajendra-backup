import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksCoachGrid extends Struct.ComponentSchema {
  collectionName: 'components_blocks_coach_grids';
  info: {
    description: 'Grid of selected coaches. Currently used on the Coaching program detail page.';
    displayName: 'Coach Grid';
    icon: 'users';
  };
  attributes: {
    coaches: Schema.Attribute.Relation<'oneToMany', 'api::coach.coach'>;
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 280;
      }>;
    max_items: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<12>;
    selection_mode: Schema.Attribute.Enumeration<
      ['manual', 'by-specialization', 'all-active']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'all-active'>;
    specialization: Schema.Attribute.Relation<'oneToOne', 'api::tag.tag'>;
  };
}

export interface BlocksCourseDetails extends Struct.ComponentSchema {
  collectionName: 'components_blocks_course_details';
  info: {
    description: 'Static course logistics. For live, bookable session dates use the Schedule Widget.';
    displayName: 'Course Details';
    icon: 'info-circle';
  };
  attributes: {
    daily_schedule: Schema.Attribute.Component<'shared.schedule-day', true>;
    duration_text: Schema.Attribute.String & Schema.Attribute.Required;
    heading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Course Details'>;
    language_of_instruction: Schema.Attribute.String;
    prerequisites: Schema.Attribute.Blocks;
    what_to_bring: Schema.Attribute.Blocks;
  };
}

export interface BlocksCtaGroup extends Struct.ComponentSchema {
  collectionName: 'components_blocks_cta_groups';
  info: {
    description: '1-3 action buttons in a row. Use for mid- or end-of-page action.';
    displayName: 'CTA Group';
    icon: 'bullhorn';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    background_style: Schema.Attribute.Enumeration<
      ['default', 'accent', 'violet', 'muted', 'image']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    ctas: Schema.Attribute.Component<'shared.cta-button', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 1;
        },
        number
      >;
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    subheading: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 240;
      }>;
  };
}

export interface BlocksExpertOpinions extends Struct.ComponentSchema {
  collectionName: 'components_blocks_expert_opinions';
  info: {
    description: 'Third-party expert credibility. Modelled globally; observed on DE Forum page.';
    displayName: 'Expert Opinions';
    icon: 'user-tie';
  };
  attributes: {
    experts: Schema.Attribute.Relation<
      'oneToMany',
      'api::expert-opinion.expert-opinion'
    >;
    heading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Expert Opinions'>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 280;
      }>;
  };
}

export interface BlocksFaqAccordion extends Struct.ComponentSchema {
  collectionName: 'components_blocks_faq_accordions';
  info: {
    description: "Collapsible Q&A list. Items marked include_in_schema_org power Google's FAQ rich result.";
    displayName: 'FAQ Accordion';
    icon: 'question';
  };
  attributes: {
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    items: Schema.Attribute.Component<'shared.faq-item', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
  };
}

export interface BlocksFeaturePanel extends Struct.ComponentSchema {
  collectionName: 'components_blocks_feature_panels';
  info: {
    description: "Coloured panel with a featured image overlay + text and CTAs. Used for marquee sections like 'The Forum' on the Landmark homepage.";
    displayName: 'Feature Panel';
    icon: 'highlighter';
  };
  attributes: {
    background_style: Schema.Attribute.Enumeration<
      ['violet', 'navy', 'muted']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'violet'>;
    body: Schema.Attribute.Blocks & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    image_position: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'left'>;
    overlay_cta: Schema.Attribute.Component<'shared.cta-button', false>;
    overlay_tagline: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    overlay_title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    primary_cta: Schema.Attribute.Component<'shared.cta-button', false>;
    secondary_cta: Schema.Attribute.Component<'shared.cta-button', false>;
  };
}

export interface BlocksHero extends Struct.ComponentSchema {
  collectionName: 'components_blocks_heroes';
  info: {
    description: 'Above-the-fold hero block. One per page, always first.';
    displayName: 'Hero';
    icon: 'rocket';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    headline: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    image_focal_point: Schema.Attribute.Enumeration<
      ['center', 'top', 'bottom', 'left', 'right']
    > &
      Schema.Attribute.DefaultTo<'center'>;
    primary_cta: Schema.Attribute.Component<'shared.cta-button', false>;
    secondary_cta: Schema.Attribute.Component<'shared.cta-button', false>;
    subheading: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 280;
      }>;
    variant: Schema.Attribute.Enumeration<
      ['default', 'video-bg', 'left-aligned', 'minimal']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'default'>;
    video_bg: Schema.Attribute.Component<'shared.wistia-video', false>;
  };
}

export interface BlocksLeadForm extends Struct.ComponentSchema {
  collectionName: 'components_blocks_lead_forms';
  info: {
    description: 'Embedded lead-capture form. Consent text must be regionally reviewed before publish.';
    displayName: 'Lead Form';
    icon: 'envelope';
  };
  attributes: {
    consent_text: Schema.Attribute.Blocks & Schema.Attribute.Required;
    form_config: Schema.Attribute.Relation<
      'oneToOne',
      'api::lead-form-config.lead-form-config'
    > &
      Schema.Attribute.Required;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    subheading: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 280;
      }>;
    submit_destination: Schema.Attribute.Enumeration<
      ['default-esp', 'hubspot', 'marketo', 'webhook']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'default-esp'>;
    success_message: Schema.Attribute.Blocks & Schema.Attribute.Required;
    webhook_url: Schema.Attribute.String;
  };
}

export interface BlocksProgramGrid extends Struct.ComponentSchema {
  collectionName: 'components_blocks_program_grids';
  info: {
    description: 'Curated grid or list of program cards. Card content is sourced from the related Program entries.';
    displayName: 'Program Grid';
    icon: 'th';
  };
  attributes: {
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 280;
      }>;
    layout: Schema.Attribute.Enumeration<['grid-3', 'grid-2', 'list']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'grid-3'>;
    programs: Schema.Attribute.Relation<'oneToMany', 'api::program.program'>;
    show_cta_per_card: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    show_descriptions: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface BlocksRelatedLinks extends Struct.ComponentSchema {
  collectionName: 'components_blocks_related_links';
  info: {
    description: 'Curated cross-link surface.';
    displayName: 'Related Links';
    icon: 'bookmark';
  };
  attributes: {
    display_mode: Schema.Attribute.Enumeration<
      ['cards', 'bullets', 'inline-pills']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'cards'>;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    links: Schema.Attribute.Component<'shared.link-card', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 2;
        },
        number
      >;
  };
}

export interface BlocksRichText extends Struct.ComponentSchema {
  collectionName: 'components_blocks_rich_texts';
  info: {
    description: 'Long-form prose escape hatch. Reach for a structured block first; only use this when nothing else fits.';
    displayName: 'Rich Text';
    icon: 'align-left';
  };
  attributes: {
    align: Schema.Attribute.Enumeration<['left', 'center']> &
      Schema.Attribute.DefaultTo<'left'>;
    body: Schema.Attribute.Blocks & Schema.Attribute.Required;
    width: Schema.Attribute.Enumeration<['narrow', 'default', 'wide']> &
      Schema.Attribute.DefaultTo<'default'>;
  };
}

export interface BlocksScheduleWidget extends Struct.ComponentSchema {
  collectionName: 'components_blocks_schedule_widgets';
  info: {
    description: 'Live program schedule sourced from the EC system. Does not cache in Strapi.';
    displayName: 'Schedule Widget';
    icon: 'calendar-alt';
  };
  attributes: {
    empty_state_message: Schema.Attribute.Blocks & Schema.Attribute.Required;
    heading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Upcoming Sessions'>;
    max_results: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<10>;
    program: Schema.Attribute.Relation<'oneToOne', 'api::program.program'> &
      Schema.Attribute.Required;
    region_filter: Schema.Attribute.String;
  };
}

export interface BlocksStatCallout extends Struct.ComponentSchema {
  collectionName: 'components_blocks_stat_callouts';
  info: {
    description: 'Single social-proof figure. For 94% and 3.5M graduates, set pull_from_global and pick the key.';
    displayName: 'Stat Callout';
    icon: 'chart-bar';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    figure: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 12;
      }>;
    global_key: Schema.Attribute.Enumeration<['main', 'secondary']>;
    icon: Schema.Attribute.Media<'images'>;
    link_to_source: Schema.Attribute.Component<'shared.link', false>;
    pull_from_global: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    source_note: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface BlocksTestimonialCarousel extends Struct.ComponentSchema {
  collectionName: 'components_blocks_testimonial_carousels';
  info: {
    description: 'Rotating testimonial cards. Prefer auto-by-program on program pages.';
    displayName: 'Testimonial Carousel';
    icon: 'quote-right';
  };
  attributes: {
    autoplay: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    autoplay_interval_ms: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 20000;
          min: 2000;
        },
        number
      > &
      Schema.Attribute.DefaultTo<6000>;
    filter_by_program: Schema.Attribute.Relation<
      'oneToOne',
      'api::program.program'
    >;
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    max_items: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 20;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<6>;
    selection_mode: Schema.Attribute.Enumeration<
      ['manual', 'auto-by-program', 'auto-featured']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'auto-featured'>;
    testimonials: Schema.Attribute.Relation<
      'oneToMany',
      'api::testimonial.testimonial'
    >;
  };
}

export interface BlocksTwoColumn extends Struct.ComponentSchema {
  collectionName: 'components_blocks_two_columns';
  info: {
    description: 'Two-column block with media on one side and text on the other. Alternate media_position for visual rhythm.';
    displayName: 'Two Column';
    icon: 'th-large';
  };
  attributes: {
    background_style: Schema.Attribute.Enumeration<['default', 'muted']> &
      Schema.Attribute.DefaultTo<'default'>;
    body: Schema.Attribute.Blocks & Schema.Attribute.Required;
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    media: Schema.Attribute.Component<'shared.media', false> &
      Schema.Attribute.Required;
    media_position: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'left'>;
  };
}

export interface BlocksValuePillars extends Struct.ComponentSchema {
  collectionName: 'components_blocks_value_pillars';
  info: {
    description: '3-column value-prop block. Always exactly 3 pillars.';
    displayName: 'Value Pillars';
    icon: 'columns';
  };
  attributes: {
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 240;
      }>;
    pillars: Schema.Attribute.Component<'shared.pillar', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 3;
        },
        number
      >;
  };
}

export interface BlocksVideoEmbed extends Struct.ComponentSchema {
  collectionName: 'components_blocks_video_embeds';
  info: {
    description: 'Inline Wistia video. For full-bleed backgrounds use Hero with variant: video-bg.';
    displayName: 'Video Embed';
    icon: 'play-circle';
  };
  attributes: {
    aspect_ratio: Schema.Attribute.Enumeration<['16:9', '4:3', '1:1']> &
      Schema.Attribute.DefaultTo<'16:9'>;
    caption: Schema.Attribute.Text;
    transcript: Schema.Attribute.Blocks;
    video: Schema.Attribute.Component<'shared.wistia-video', false> &
      Schema.Attribute.Required;
  };
}

export interface SharedBrandColour extends Struct.ComponentSchema {
  collectionName: 'components_shared_brand_colours';
  info: {
    description: 'Named brand colour used inside global-settings.';
    displayName: 'Brand Colour';
    icon: 'palette';
  };
  attributes: {
    hex: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    usage_note: Schema.Attribute.Text;
  };
}

export interface SharedCtaButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_cta_buttons';
  info: {
    description: 'Action button: link plus visual style.';
    displayName: 'CTA Button';
    icon: 'cursor';
  };
  attributes: {
    experiment_key: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    link: Schema.Attribute.Component<'shared.link', false> &
      Schema.Attribute.Required;
    size: Schema.Attribute.Enumeration<['sm', 'md', 'lg']> &
      Schema.Attribute.DefaultTo<'md'>;
    style: Schema.Attribute.Enumeration<
      ['primary', 'secondary', 'tertiary', 'text']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    description: 'Single Q&A pair used inside the FAQ Accordion block.';
    displayName: 'FAQ Item';
    icon: 'question-circle';
  };
  attributes: {
    answer: Schema.Attribute.Blocks & Schema.Attribute.Required;
    include_in_schema_org: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    question: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 240;
      }>;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    description: 'Polymorphic link \u2014 either an internal Page/Program reference or an external URL.';
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    anchor_id: Schema.Attribute.String;
    email: Schema.Attribute.Email;
    external_url: Schema.Attribute.String;
    internal_page: Schema.Attribute.Relation<'oneToOne', 'api::page.page'>;
    internal_program: Schema.Attribute.Relation<
      'oneToOne',
      'api::program.program'
    >;
    kind: Schema.Attribute.Enumeration<
      [
        'internal-page',
        'internal-program',
        'external',
        'anchor',
        'email',
        'tel',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'internal-page'>;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    open_in_new_tab: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    phone: Schema.Attribute.String;
    rel_nofollow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedLinkCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_link_cards';
  info: {
    description: 'Cross-link card used inside the Related Links block.';
    displayName: 'Link Card';
    icon: 'id-card';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.Component<'shared.link', false> &
      Schema.Attribute.Required;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    description: 'Image or Wistia video, with caption and accessibility text.';
    displayName: 'Media';
    icon: 'picture';
  };
  attributes: {
    alt_text: Schema.Attribute.String & Schema.Attribute.Required;
    caption: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    is_decorative: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    kind: Schema.Attribute.Enumeration<['image', 'wistia-video']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'image'>;
    video: Schema.Attribute.Component<'shared.wistia-video', false>;
  };
}

export interface SharedOutcome extends Struct.ComponentSchema {
  collectionName: 'components_shared_outcomes';
  info: {
    description: 'Single learning outcome bullet, used inside Program.';
    displayName: 'Outcome';
    icon: 'check';
  };
  attributes: {
    icon: Schema.Attribute.String;
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
  };
}

export interface SharedPillar extends Struct.ComponentSchema {
  collectionName: 'components_shared_pillars';
  info: {
    description: 'Single pillar used inside the 3-pillar value-props block.';
    displayName: 'Pillar';
    icon: 'layer-group';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 240;
      }>;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    icon: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    link: Schema.Attribute.Component<'shared.link', false>;
  };
}

export interface SharedPricing extends Struct.ComponentSchema {
  collectionName: 'components_shared_pricing';
  info: {
    description: 'Price display. Currently used by Coaching program.';
    displayName: 'Pricing';
    icon: 'money-bill';
  };
  attributes: {
    amount: Schema.Attribute.Decimal & Schema.Attribute.Required;
    currency: Schema.Attribute.Enumeration<
      [
        'USD',
        'EUR',
        'GBP',
        'CAD',
        'AUD',
        'NZD',
        'INR',
        'SGD',
        'ZAR',
        'BRL',
        'HKD',
        'KES',
        'TRY',
        'KRW',
        'JPY',
        'THB',
        'MXN',
        'DKK',
        'SEK',
      ]
    > &
      Schema.Attribute.Required;
    fine_print: Schema.Attribute.Text;
    package_session_count: Schema.Attribute.Integer;
    period: Schema.Attribute.Enumeration<
      ['one-time', 'per-session', 'per-month', 'per-year', 'package']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'one-time'>;
  };
}

export interface SharedScheduleDay extends Struct.ComponentSchema {
  collectionName: 'components_shared_schedule_days';
  info: {
    description: 'Single day of a course schedule, used inside Course Details block.';
    displayName: 'Schedule Day';
    icon: 'calendar-day';
  };
  attributes: {
    day_label: Schema.Attribute.String & Schema.Attribute.Required;
    end_time: Schema.Attribute.String;
    start_time: Schema.Attribute.String;
    summary: Schema.Attribute.Text;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seo';
  info: {
    description: 'Per-entry SEO metadata. Used by every page-level content type.';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    canonical_url: Schema.Attribute.String;
    meta_description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    meta_title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    og_image_override: Schema.Attribute.Media<'images'>;
    robots: Schema.Attribute.Enumeration<
      ['index,follow', 'noindex,follow', 'noindex,nofollow']
    > &
      Schema.Attribute.DefaultTo<'index,follow'>;
    structured_data_type: Schema.Attribute.Enumeration<
      [
        'none',
        'Organization',
        'Article',
        'Course',
        'Event',
        'FAQPage',
        'Person',
      ]
    > &
      Schema.Attribute.DefaultTo<'none'>;
  };
}

export interface SharedVantoCredibility extends Struct.ComponentSchema {
  collectionName: 'components_shared_vanto_credibility';
  info: {
    description: 'Vanto Group credibility signal block, surfaced from global-settings.';
    displayName: 'Vanto Credibility';
    icon: 'trophy';
  };
  attributes: {
    award_logo: Schema.Attribute.Media<'images'>;
    body: Schema.Attribute.Text;
    external_link: Schema.Attribute.Component<'shared.link', false>;
    headline: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedWistiaVideo extends Struct.ComponentSchema {
  collectionName: 'components_shared_wistia_videos';
  info: {
    description: 'Wistia video reference. Account ID is sourced from global-settings.';
    displayName: 'Wistia Video';
    icon: 'video';
  };
  attributes: {
    duration_seconds: Schema.Attribute.Integer;
    external_url: Schema.Attribute.String;
    iframe_url: Schema.Attribute.String;
    poster_override: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
    wistia_id: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blocks.coach-grid': BlocksCoachGrid;
      'blocks.course-details': BlocksCourseDetails;
      'blocks.cta-group': BlocksCtaGroup;
      'blocks.expert-opinions': BlocksExpertOpinions;
      'blocks.faq-accordion': BlocksFaqAccordion;
      'blocks.feature-panel': BlocksFeaturePanel;
      'blocks.hero': BlocksHero;
      'blocks.lead-form': BlocksLeadForm;
      'blocks.program-grid': BlocksProgramGrid;
      'blocks.related-links': BlocksRelatedLinks;
      'blocks.rich-text': BlocksRichText;
      'blocks.schedule-widget': BlocksScheduleWidget;
      'blocks.stat-callout': BlocksStatCallout;
      'blocks.testimonial-carousel': BlocksTestimonialCarousel;
      'blocks.two-column': BlocksTwoColumn;
      'blocks.value-pillars': BlocksValuePillars;
      'blocks.video-embed': BlocksVideoEmbed;
      'shared.brand-colour': SharedBrandColour;
      'shared.cta-button': SharedCtaButton;
      'shared.faq-item': SharedFaqItem;
      'shared.link': SharedLink;
      'shared.link-card': SharedLinkCard;
      'shared.media': SharedMedia;
      'shared.outcome': SharedOutcome;
      'shared.pillar': SharedPillar;
      'shared.pricing': SharedPricing;
      'shared.schedule-day': SharedScheduleDay;
      'shared.seo': SharedSeo;
      'shared.vanto-credibility': SharedVantoCredibility;
      'shared.wistia-video': SharedWistiaVideo;
    }
  }
}
