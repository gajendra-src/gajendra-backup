import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksB2BMarquee extends Struct.ComponentSchema {
  collectionName: 'components_blocks_b2b_marquees';
  info: {
    description: 'Corporate/B2B section with 1/3 left column heading + 2/3 right column of 2-4 cards on beige. Used by the Vanto Group section on the homepage.';
    displayName: 'B2B Marquee';
    icon: 'building';
  };
  attributes: {
    background_style: Schema.Attribute.Enumeration<
      ['dark-purple', 'navy', 'teal']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'dark-purple'>;
    cards: Schema.Attribute.Component<'shared.b2b-card', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 1;
        },
        number
      >;
    left_heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    left_subheading: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 320;
      }>;
  };
}

export interface BlocksBenefitGrid extends Struct.ComponentSchema {
  collectionName: 'components_blocks_benefit_grids';
  info: {
    description: "Grid of 2-12 benefit cards, each with icon + heading + body. Reach for this when Value Pillars (locked at 3) isn't right.";
    displayName: 'Benefit Grid';
    icon: 'star';
  };
  attributes: {
    benefits: Schema.Attribute.Component<'shared.pillar', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 12;
          min: 2;
        },
        number
      >;
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 280;
      }>;
    layout: Schema.Attribute.Enumeration<['grid-3', 'grid-2', 'grid-4']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'grid-3'>;
  };
}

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

export interface BlocksCourseSummary extends Struct.ComponentSchema {
  collectionName: 'components_blocks_course_summaries';
  info: {
    description: 'Pattern repeated across Advanced Programs subpages: heading + body intro + bulleted outcomes + schedule/leaders/additional-info blocks.';
    displayName: 'Course Summary';
    icon: 'graduation-cap';
  };
  attributes: {
    additional_info_heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    additional_info_text: Schema.Attribute.Blocks;
    body: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    leaders_heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    leaders_text: Schema.Attribute.Blocks;
    outcomes: Schema.Attribute.JSON;
    outcomes_heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    schedule_heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }> &
      Schema.Attribute.DefaultTo<'Course Schedule'>;
    schedule_text: Schema.Attribute.Blocks;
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
      [
        'default',
        'accent',
        'violet',
        'muted',
        'image',
        'dust-purple',
        'limestone',
        'navy',
      ]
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

export interface BlocksFacultyGrid extends Struct.ComponentSchema {
  collectionName: 'components_blocks_faculty_grids';
  info: {
    description: 'Grid of Forum / Advanced Course leaders. Mirrors coach-grid but for faculty, sourced from api::leader.';
    displayName: 'Faculty Grid';
    icon: 'users';
  };
  attributes: {
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
      }>;
    leaders: Schema.Attribute.Relation<'oneToMany', 'api::leader.leader'>;
    max_items: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<24>;
    selection_mode: Schema.Attribute.Enumeration<['manual', 'all-active']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'all-active'>;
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
    image: Schema.Attribute.Media<'images'>;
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
    image: Schema.Attribute.Media<'images'>;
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

export interface BlocksImpressum extends Struct.ComponentSchema {
  collectionName: 'components_blocks_impressums';
  info: {
    description: 'Renders structured legal-entity disclosure from an Impressum entry. Required for DE TMG \u00A75/\u00A755 compliance.';
    displayName: 'Impressum';
    icon: 'info-circle';
  };
  attributes: {
    heading_override: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    impressum: Schema.Attribute.Relation<
      'oneToOne',
      'api::impressum.impressum'
    > &
      Schema.Attribute.Required;
    show_effective_date: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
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
    success_message: Schema.Attribute.Blocks & Schema.Attribute.Required;
  };
}

export interface BlocksLegalText extends Struct.ComponentSchema {
  collectionName: 'components_blocks_legal_texts';
  info: {
    description: 'Renders long-form Legal Content body (terms, privacy, cookie policy). Reads from a Legal Content entry.';
    displayName: 'Legal Text';
    icon: 'balance-scale';
  };
  attributes: {
    legal_content: Schema.Attribute.Relation<
      'oneToOne',
      'api::legal-content.legal-content'
    > &
      Schema.Attribute.Required;
    render_anchored_sections: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    show_effective_date: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    show_legal_owner: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface BlocksOfficeLocator extends Struct.ComponentSchema {
  collectionName: 'components_blocks_office_locators';
  info: {
    description: 'Region-grouped office directory. Used on /contactusoffices.';
    displayName: 'Office Locator';
    icon: 'map-marker';
  };
  attributes: {
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
      }>;
    layout: Schema.Attribute.Enumeration<
      ['accordion-by-region', 'filterable-list']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'accordion-by-region'>;
    offices: Schema.Attribute.Relation<'oneToMany', 'api::office.office'>;
  };
}

export interface BlocksPressArchive extends Struct.ComponentSchema {
  collectionName: 'components_blocks_press_archives';
  info: {
    description: 'Paginated list of Article entries filtered by kind. Used by newsroom, press releases, in-the-news, research, and DE studies-and-articles.';
    displayName: 'Press Archive';
    icon: 'newspaper-o';
  };
  attributes: {
    archive_link_label: Schema.Attribute.String;
    archive_link_url: Schema.Attribute.String;
    filter_by_kind: Schema.Attribute.Enumeration<
      ['newsroom', 'research', 'story', 'press-release', 'all']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'all'>;
    filter_by_tag: Schema.Attribute.Relation<'oneToOne', 'api::tag.tag'>;
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 280;
      }>;
    items_per_page: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<10>;
    show_hero_thumbnail: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    show_source_publication: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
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

export interface BlocksQuestionCallout extends Struct.ComponentSchema {
  collectionName: 'components_blocks_question_callouts';
  info: {
    description: 'Rhetorical question band: prominent question heading + supporting body. Used on /personal-coaching-program.';
    displayName: 'Question Callout';
    icon: 'question-circle';
  };
  attributes: {
    alignment: Schema.Attribute.Enumeration<['center', 'left']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'center'>;
    background_style: Schema.Attribute.Enumeration<
      ['limestone', 'dust-purple', 'default']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'limestone'>;
    body: Schema.Attribute.Blocks;
    question: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 240;
      }>;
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
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 800;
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

export interface BlocksSectionCardGrid extends Struct.ComponentSchema {
  collectionName: 'components_blocks_section_card_grids';
  info: {
    description: 'Grid of image cards linking to child pages or external destinations. Used on hub pages like /about-us and /advanced-programs.';
    displayName: 'Section Card Grid';
    icon: 'grid';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.link-card', true> &
      Schema.Attribute.Required;
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
      }>;
  };
}

export interface BlocksSeminarCatalog extends Struct.ComponentSchema {
  collectionName: 'components_blocks_seminar_catalogs';
  info: {
    description: 'Paginated grid of Seminar Instance entries under a parent program. Used by Evening Seminars and Master Class Series.';
    displayName: 'Seminar Catalog';
    icon: 'calendar-check-o';
  };
  attributes: {
    filter_by_kind: Schema.Attribute.Enumeration<
      ['evening-seminar', 'master-class', 'all']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'all'>;
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 280;
      }>;
    items_per_page: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<9>;
    layout: Schema.Attribute.Enumeration<['grid-3', 'grid-2', 'list']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'grid-3'>;
    parent_program: Schema.Attribute.Relation<
      'oneToOne',
      'api::program.program'
    > &
      Schema.Attribute.Required;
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

export interface BlocksSubscriptionFeatures extends Struct.ComponentSchema {
  collectionName: 'components_blocks_subscription_features';
  info: {
    description: 'Membership pricing + features list + payment terms + CTA. Used by /subscription.';
    displayName: 'Subscription Features';
    icon: 'id-badge';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta-button', false> &
      Schema.Attribute.Required;
    features: Schema.Attribute.Component<'shared.outcome', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 15;
          min: 1;
        },
        number
      >;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 320;
      }>;
    payment_terms: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
      }>;
    pricing: Schema.Attribute.Component<'shared.pricing', false> &
      Schema.Attribute.Required;
    secondary_cta: Schema.Attribute.Component<'shared.cta-button', false>;
  };
}

export interface BlocksSyllabusAccordion extends Struct.ComponentSchema {
  collectionName: 'components_blocks_syllabus_accordions';
  info: {
    description: "Course syllabus broken into days, each day containing ordered segments. Used by the Forum syllabus and the DE Forum's inline syllabus.";
    displayName: 'Syllabus Accordion';
    icon: 'list-alt';
  };
  attributes: {
    days: Schema.Attribute.Component<'shared.syllabus-day', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 7;
          min: 1;
        },
        number
      >;
    default_expanded: Schema.Attribute.Enumeration<['none', 'first', 'all']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'first'>;
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 320;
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
    display_mode: Schema.Attribute.Enumeration<['carousel', 'grid']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'carousel'>;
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

export interface SharedB2BCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_b2b_cards';
  info: {
    description: "One card inside the B2B Marquee block (e.g. 'Landmark Public & In-House Programs' or 'Vanto Group Services').";
    displayName: 'B2B Card';
    icon: 'briefcase';
  };
  attributes: {
    badge_image: Schema.Attribute.Media<'images'>;
    badge_text: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    body: Schema.Attribute.Blocks & Schema.Attribute.Required;
    cta: Schema.Attribute.Component<'shared.cta-button', false>;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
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
        maxLength: 500;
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

export interface SharedSyllabusDay extends Struct.ComponentSchema {
  collectionName: 'components_shared_syllabus_days';
  info: {
    description: 'One day of a course syllabus. Holds an ordered list of segments.';
    displayName: 'Syllabus Day';
    icon: 'calendar-day';
  };
  attributes: {
    day_label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    segments: Schema.Attribute.Component<'shared.syllabus-segment', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 12;
          min: 1;
        },
        number
      >;
    summary: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 320;
      }>;
  };
}

export interface SharedSyllabusSegment extends Struct.ComponentSchema {
  collectionName: 'components_shared_syllabus_segments';
  info: {
    description: "One topic within a syllabus day (e.g. 'II. Already Always Listening').";
    displayName: 'Syllabus Segment';
    icon: 'list-ol';
  };
  attributes: {
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
    label: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 12;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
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
      'blocks.b2b-marquee': BlocksB2BMarquee;
      'blocks.benefit-grid': BlocksBenefitGrid;
      'blocks.coach-grid': BlocksCoachGrid;
      'blocks.course-details': BlocksCourseDetails;
      'blocks.course-summary': BlocksCourseSummary;
      'blocks.cta-group': BlocksCtaGroup;
      'blocks.expert-opinions': BlocksExpertOpinions;
      'blocks.faculty-grid': BlocksFacultyGrid;
      'blocks.faq-accordion': BlocksFaqAccordion;
      'blocks.feature-panel': BlocksFeaturePanel;
      'blocks.hero': BlocksHero;
      'blocks.impressum': BlocksImpressum;
      'blocks.lead-form': BlocksLeadForm;
      'blocks.legal-text': BlocksLegalText;
      'blocks.office-locator': BlocksOfficeLocator;
      'blocks.press-archive': BlocksPressArchive;
      'blocks.program-grid': BlocksProgramGrid;
      'blocks.question-callout': BlocksQuestionCallout;
      'blocks.related-links': BlocksRelatedLinks;
      'blocks.rich-text': BlocksRichText;
      'blocks.schedule-widget': BlocksScheduleWidget;
      'blocks.section-card-grid': BlocksSectionCardGrid;
      'blocks.seminar-catalog': BlocksSeminarCatalog;
      'blocks.stat-callout': BlocksStatCallout;
      'blocks.subscription-features': BlocksSubscriptionFeatures;
      'blocks.syllabus-accordion': BlocksSyllabusAccordion;
      'blocks.testimonial-carousel': BlocksTestimonialCarousel;
      'blocks.two-column': BlocksTwoColumn;
      'blocks.value-pillars': BlocksValuePillars;
      'blocks.video-embed': BlocksVideoEmbed;
      'shared.b2b-card': SharedB2BCard;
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
      'shared.syllabus-day': SharedSyllabusDay;
      'shared.syllabus-segment': SharedSyllabusSegment;
      'shared.vanto-credibility': SharedVantoCredibility;
      'shared.wistia-video': SharedWistiaVideo;
    }
  }
}
