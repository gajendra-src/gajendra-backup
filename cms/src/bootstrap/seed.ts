import type { Core } from '@strapi/strapi';
import { uploadSeedImages, UploadedMap } from './uploads';
import {
  SEED_LOCALES,
  globalSettings,
  leadFormConfigs,
  coaches,
  programs,
  testimonials,
  homepageContent,
  siteNavigation,
} from './seed-content';

const SEED_MARKER_SLUG = 'the-landmark-forum';

const RESETTABLE_TYPES = [
  'api::page.page',
  'api::program.program',
  'api::coach.coach',
  'api::testimonial.testimonial',
  'api::lead-form-config.lead-form-config',
  'api::site-navigation.site-navigation',
  'api::global-setting.global-setting',
] as const;

async function resetSeedData(strapi: Core.Strapi) {
  strapi.log.warn('[bootstrap] SEED_RESET=true — wiping all seeded content + uploads');
  for (const uid of RESETTABLE_TYPES) {
    // db.query.deleteMany hits the SQL table directly — wipes all rows
    // across all locales and draft/published variants, which strapi.documents
    // .delete by documentId can miss when localized variants exist.
    const result = await strapi.db.query(uid as never).deleteMany({} as never);
    const count = (result as { count?: number })?.count ?? 0;
    strapi.log.info(`[bootstrap]   wiped ${count} rows from ${uid}`);
  }
  const fileDelete = await strapi.db.query('plugin::upload.file').deleteMany({});
  const fileCount = (fileDelete as { count?: number })?.count ?? 0;
  strapi.log.info(`[bootstrap]   wiped ${fileCount} upload records`);
}

export async function seedDemoContent(strapi: Core.Strapi) {
  if (process.env.SEED_RESET === 'true') {
    await resetSeedData(strapi);
  }

  // Idempotency: if marker exists, skip.
  const existing = await strapi.documents('api::program.program').findMany({
    filters: { slug: SEED_MARKER_SLUG },
    locale: 'en',
  });
  if (existing.length > 0) {
    strapi.log.info('[bootstrap] Demo content already seeded, skipping.');
    return;
  }

  strapi.log.info('[bootstrap] Seeding demo content...');

  const uploads = await uploadSeedImages(strapi);

  await seedGlobalSettings(strapi, uploads);
  const leadFormDocIds = await seedLeadFormConfigs(strapi);
  const coachDocIds = await seedCoaches(strapi, uploads);
  const programDocIds = await seedPrograms(strapi, uploads, coachDocIds, leadFormDocIds);
  const testimonialDocIds = await seedTestimonials(strapi, uploads, programDocIds);
  await seedHomepages(strapi, uploads, programDocIds, testimonialDocIds);
  await seedSiteNavigation(strapi);

  strapi.log.info('[bootstrap] Demo content seeded.');
}

// ---------------------------------------------------------------------------

async function seedGlobalSettings(strapi: Core.Strapi, uploads: UploadedMap) {
  const data = globalSettings(uploads);
  await strapi.documents('api::global-setting.global-setting').create({
    data: data as never,
    status: 'published',
  } as never);
  strapi.log.info('[bootstrap] Created global settings');
}

async function seedLeadFormConfigs(strapi: Core.Strapi): Promise<Record<string, string>> {
  const ids: Record<string, string> = {};
  for (const cfg of leadFormConfigs) {
    const created = await strapi.documents('api::lead-form-config.lead-form-config').create({
      data: cfg as never,
    });
    ids[cfg.name] = created.documentId;
  }
  strapi.log.info(`[bootstrap] Created ${leadFormConfigs.length} lead-form configs`);
  return ids;
}

async function seedCoaches(strapi: Core.Strapi, uploads: UploadedMap): Promise<string[]> {
  const docIds: string[] = [];
  for (const coach of coaches) {
    const enData = coach.i18n['en']!;
    const created = await strapi.documents('api::coach.coach').create({
      data: {
        name: coach.name,
        slug: coach.slug,
        title: enData.title,
        bio: paragraphToBlocks(enData.bio),
        photo: uploads[coach.photoKey],
        timezone: coach.timezone,
        active: true,
      } as never,
      locale: 'en',
      status: 'published',
    });

    // Other locales
    for (const locale of SEED_LOCALES) {
      if (locale === 'en') continue;
      const localeData = coach.i18n[locale];
      if (!localeData) continue;
      await strapi.documents('api::coach.coach').update({
        documentId: created.documentId,
        locale,
        data: {
          title: localeData.title,
          bio: paragraphToBlocks(localeData.bio),
        } as never,
        status: 'published',
      });
    }
    docIds.push(created.documentId);
  }
  strapi.log.info(`[bootstrap] Created ${coaches.length} coaches in ${SEED_LOCALES.length} locales`);
  return docIds;
}

async function seedPrograms(
  strapi: Core.Strapi,
  uploads: UploadedMap,
  coachDocIds: string[],
  leadFormDocIds: Record<string, string>,
): Promise<Record<string, string>> {
  const byCategory: Record<string, string> = {};
  for (const prog of programs) {
    const enData = prog.i18n['en'];

    const baseData: Record<string, unknown> = {
      title: enData.title,
      slug: enData.slug,
      category: prog.category,
      summary: enData.summary,
      description: paragraphToBlocks(enData.description),
      outcomes: enData.outcomes.map(text => ({ text })),
      duration_text: enData.duration_text,
      hero_image: uploads[prog.heroKey],
      lead_form_enabled: true,
      lead_form_config: prog.hasCoaches ? leadFormDocIds['coaching'] : leadFormDocIds['default'],
      ec_program_id: prog.ec_program_id,
    };

    if (prog.hasCoaches) {
      baseData.coaches = coachDocIds;
    }
    if (prog.pricing) {
      baseData.pricing = prog.pricing;
    }

    const created = await strapi.documents('api::program.program').create({
      data: baseData as never,
      locale: 'en',
      status: 'published',
    });

    for (const locale of SEED_LOCALES) {
      if (locale === 'en') continue;
      const localeData = prog.i18n[locale];
      if (!localeData) continue;

      const localeData2: Record<string, unknown> = {
        title: localeData.title,
        slug: localeData.slug,
        summary: localeData.summary,
        description: paragraphToBlocks(localeData.description),
        outcomes: localeData.outcomes.map(text => ({ text })),
        duration_text: localeData.duration_text,
      };

      // Per-locale hero image override. Convention: an upload named
      // `program-<heroKey>-<locale>` (e.g. program-forum-ja-JP) gets
      // attached to that locale's variant via the i18n'd
      // hero_image_override slot, so e.g. Japanese visitors see a
      // Japanese-context program thumbnail. Falls back to the default
      // hero_image (set on the en variant) when no override exists.
      const overrideKey = `${prog.heroKey}-${locale}`;
      if (uploads[overrideKey]) {
        localeData2.hero_image_override = uploads[overrideKey];
      }

      await strapi.documents('api::program.program').update({
        documentId: created.documentId,
        locale,
        data: localeData2 as never,
        status: 'published',
      });
    }

    byCategory[prog.category] = created.documentId;
  }
  strapi.log.info(`[bootstrap] Created ${programs.length} programs in ${SEED_LOCALES.length} locales`);
  return byCategory;
}

async function seedTestimonials(
  strapi: Core.Strapi,
  uploads: UploadedMap,
  programDocIds: Record<string, string>,
): Promise<string[]> {
  const docIds: string[] = [];
  // Distribute testimonials across programs roughly
  const programOrder = ['forum', 'forum', 'forum', 'advanced'];
  for (let i = 0; i < testimonials.length; i++) {
    const t = testimonials[i];
    const enData = t.i18n['en'];
    const created = await strapi.documents('api::testimonial.testimonial').create({
      data: {
        quote: enData.quote,
        attribution_name: t.attribution_name,
        attribution_title: enData.attribution_title,
        attribution_location: enData.attribution_location,
        portrait: uploads[t.portraitKey],
        featured: t.featured,
        source_locale: t.source_locale,
        program: programDocIds[programOrder[i] || 'forum'],
      } as never,
      locale: 'en',
      status: 'published',
    });

    for (const locale of SEED_LOCALES) {
      if (locale === 'en') continue;
      const ld = t.i18n[locale];
      await strapi.documents('api::testimonial.testimonial').update({
        documentId: created.documentId,
        locale,
        data: {
          quote: ld.quote,
          attribution_title: ld.attribution_title,
          attribution_location: ld.attribution_location,
        } as never,
        status: 'published',
      });
    }
    docIds.push(created.documentId);
  }
  strapi.log.info(`[bootstrap] Created ${testimonials.length} testimonials in ${SEED_LOCALES.length} locales`);
  return docIds;
}

async function seedHomepages(
  strapi: Core.Strapi,
  uploads: UploadedMap,
  programDocIds: Record<string, string>,
  testimonialDocIds: string[],
) {
  let homepageDocId: string | null = null;

  for (const locale of SEED_LOCALES) {
    const c = homepageContent[locale];
    const blocks = composeHomepageBlocks(c, uploads, programDocIds);

    if (!homepageDocId) {
      const created = await strapi.documents('api::page.page').create({
        data: {
          title: c.title,
          slug: '/',
          page_kind: 'home',
          seo: {
            meta_title: c.meta_title,
            meta_description: c.meta_description,
            robots: 'index,follow',
            structured_data_type: 'Organization',
          },
          blocks,
        } as never,
        locale,
        status: 'published',
      });
      homepageDocId = created.documentId;
    } else {
      await strapi.documents('api::page.page').update({
        documentId: homepageDocId,
        locale,
        data: {
          title: c.title,
          slug: '/',
          seo: {
            meta_title: c.meta_title,
            meta_description: c.meta_description,
            robots: 'index,follow',
            structured_data_type: 'Organization',
          },
          blocks,
        } as never,
        status: 'published',
      });
    }
  }
  strapi.log.info(`[bootstrap] Created homepage in ${SEED_LOCALES.length} locales`);
}

function composeHomepageBlocks(
  c: typeof homepageContent['en'],
  uploads: UploadedMap,
  programDocIds: Record<string, string>,
) {
  return [
    {
      __component: 'blocks.hero',
      eyebrow: c.hero_eyebrow,
      headline: c.hero_headline,
      subheading: c.hero_subheading,
      // Per-locale image (falls back to generic 'hero-home' for en/default).
      // Demonstrates that media is i18n'd not just text — Japanese sees a
      // Japanese cultural scene, Brazil sees Rio, Germany sees Berlin, etc.
      image: uploads[c.hero_image_key ?? 'hero-home'],
      image_focal_point: 'center',
      variant: 'video-bg',
      // Per-locale video. US (en) gets a curated Vimeo embed; other locales
      // share a Pexels stock MP4 placeholder until each region records its own.
      video_bg: c.hero_video ?? {
        external_url: 'https://videos.pexels.com/video-files/3209828/3209828-uhd_2560_1440_25fps.mp4',
        title: 'Homepage hero background',
      },
      primary_cta: {
        link: {
          label: c.hero_primary_cta,
          kind: 'anchor',
          anchor_id: 'programs',
          open_in_new_tab: false,
          rel_nofollow: false,
        },
        style: 'primary',
        size: 'lg',
        experiment_key: 'demo.hero_headline_variant',
      },
    },
    // Forum feature panel — violet marquee that mirrors landmarkworldwide.com's
    // "The Forum / An experience like no other" section. Sits directly under
    // the hero and uses the program's hero image as the overlay portrait.
    {
      __component: 'blocks.feature-panel',
      background_style: 'violet',
      image: uploads['program-forum'],
      image_position: 'left',
      overlay_title: c.feature_overlay_title,
      overlay_tagline: c.feature_overlay_tagline,
      overlay_cta: {
        link: {
          label: c.feature_overlay_cta,
          kind: 'anchor',
          anchor_id: 'testimonials',
          open_in_new_tab: false,
          rel_nofollow: false,
        },
        style: 'tertiary',
        size: 'sm',
      },
      body: paragraphToBlocks(c.feature_body),
      primary_cta: {
        link: {
          label: c.feature_primary_cta,
          kind: 'anchor',
          anchor_id: 'programs',
          open_in_new_tab: false,
          rel_nofollow: false,
        },
        style: 'tertiary',
        size: 'md',
      },
      secondary_cta: {
        link: {
          label: c.feature_secondary_cta,
          kind: 'external',
          external_url: 'https://ec.landmark.local/intro-video',
          open_in_new_tab: false,
          rel_nofollow: false,
        },
        style: 'secondary',
        size: 'md',
      },
    },
    {
      __component: 'blocks.value-pillars',
      heading: c.pillars_heading,
      pillars: [
        { icon: uploads['pillar-global'],      heading: c.pillars[0].heading, description: c.pillars[0].description },
        { icon: uploads['pillar-methodology'], heading: c.pillars[1].heading, description: c.pillars[1].description },
        { icon: uploads['pillar-impact'],      heading: c.pillars[2].heading, description: c.pillars[2].description },
      ],
    },
    // NOTE: removed the standalone 94% stat-callout (Q13) — Card 3 of
    // value-pillars now embeds the 94% quote inline with italic emphasis.

    // "After The Forum - A World of Possibilities" — 3-card row with intro
    // paragraph + large-image cards. Mirrors landmarkworldwide.com (Q14–Q20).
    {
      __component: 'blocks.related-links',
      heading: 'After The Forum - A World of Possibilities',
      intro:
        "Discover a world of possibilities where you continue to expand your power, effectiveness, and self-expression; where you can make a difference; or where you can participate with Landmark's Global Community – delivered in various formats and all designed to empower you to impact what you care about most and in a range of formats for you to choose from that works best for you. These areas of opportunities are available through individual purchases or a special Landmark subscription.",
      display_mode: 'cards',
      links: [
        {
          heading: 'Advanced Programs',
          description:
            'From in-depth weekend courses to weekly seminars, from one-on-one coaching to powerful on-demand content, we deliver a large range of offerings that will have you realize what matters most to you.',
          // Matches live site visual: rock climber image (sourced from Pexels;
          // swap for Landmark's real asset when available).
          image: uploads['after-forum-climber'] ?? uploads['program-advanced'],
          link: {
            label: 'Discover Advanced Programs',
            kind: 'anchor',
            anchor_id: 'programs',
            open_in_new_tab: false,
            rel_nofollow: false,
          },
        },
        {
          heading: 'The Landmark Community',
          description:
            'Participate in one or all of the networks that make up the rich and diverse Landmark Community – engage in unique, powerful and fun conversations in areas that interest you, and that empower you in creating and furthering those possibilities that inspire you.',
          // Matches live: group selfie image.
          image: uploads['after-forum-community'] ?? uploads['program-coaching'],
          link: {
            label: 'Visit LandmarkConnect',
            kind: 'external',
            external_url: 'https://landmarkconnect.com',
            open_in_new_tab: true,
            rel_nofollow: false,
          },
        },
        {
          heading: 'Make a Difference',
          description:
            'Through our industry leading training, the Landmark Training Academy powerfully expands your ability to be a leader and make a difference in the lives of others.',
          // Matches live: speaker at podium with microphone.
          image: uploads['after-forum-difference'] ?? uploads['program-comms'] ?? uploads['program-advanced'],
          link: {
            label: 'Lead an Introduction',
            kind: 'anchor',
            anchor_id: 'programs',
            open_in_new_tab: false,
            rel_nofollow: false,
          },
        },
      ],
    },

    // NOTE: removed the standalone 3.5M+ stat-callout (Q21) — not on live homepage.

    // Vanto Group / corporate marquee — dark purple band with 1/3 left
    // heading + 2/3 right two-card grid + Forbes badge (Q23, Q24, Q25).
    {
      __component: 'blocks.b2b-marquee',
      background_style: 'dark-purple',
      left_heading: 'Create Breakthrough Results in Your Company',
      cards: [
        {
          heading: 'Landmark Public & In-House Programs',
          body: paragraphToBlocks(
            "Engage your organization with Landmark's public programs or bring our work in-house. Tailored for the unique outcomes your team is committed to — productivity, alignment, innovation.",
          ),
          cta: {
            link: {
              label: 'Contact Us Today',
              kind: 'anchor',
              anchor_id: 'contact-b2b',
              open_in_new_tab: false,
              rel_nofollow: false,
            },
            style: 'primary',
            size: 'md',
          },
        },
        {
          heading: 'Vanto Group Services',
          body: paragraphToBlocks(
            "Landmark's corporate consulting arm partners with leaders at Apple, NASA, BHP Billiton and many more to deliver breakthrough business results. Recognized by Forbes for six consecutive years.",
          ),
          cta: {
            link: {
              label: 'Learn How',
              kind: 'external',
              external_url: 'https://www.vantogroup.com/',
              open_in_new_tab: true,
              rel_nofollow: false,
            },
            style: 'primary',
            size: 'md',
          },
          badge_text: 'Forbes 2025*',
        },
      ],
    },

    // NOTE: removed the violet "See what's possible / Find an Introduction"
    // cta-group block (Q22) — not on the live homepage.
  ];
}

async function seedSiteNavigation(strapi: Core.Strapi) {
  let docId: string | null = null;
  for (const locale of SEED_LOCALES) {
    const n = siteNavigation[locale];
    const data = {
      header_links: n.header_links.map(l => ({
        label: l.label,
        kind: l.kind,
        external_url: l.external_url,
        anchor_id: l.anchor_id,
        open_in_new_tab: false,
        rel_nofollow: false,
      })),
      header_cta: {
        link: {
          label: n.header_cta_label,
          kind: 'external',
          external_url: 'https://ec.landmark.local/schedule',
          open_in_new_tab: false,
          rel_nofollow: false,
        },
        style: 'primary',
        size: 'md',
      },
      show_cart: false,
      footer_columns: n.footer_columns,
      footer_legal_links: n.footer_legal.map(l => ({
        label: l.label,
        kind: 'external',
        external_url: '#',
        open_in_new_tab: false,
        rel_nofollow: false,
      })),
      social_links: n.social.map(s => ({
        label: s.label,
        kind: 'external',
        external_url: s.url,
        open_in_new_tab: true,
        rel_nofollow: false,
      })),
      copyright_text: n.copyright_text,
      language_switcher_label: n.language_switcher_label,
      regional_phone: n.regional_phone,
      // "Also of Interest" footer section (Q30). Hardcoded English defaults
      // for now; localize via siteNavigation[locale].also_of_interest later
      // if Landmark editors want per-locale entries.
      also_of_interest: [
        { label: 'Advanced Communication Forum Programs',          href: '/advanced-programs/communication-programs' },
        { label: 'Master Class Seminar: Relationships: The…',      href: '/advanced-programs/master-class-series/relationship-the-basics' },
        { label: 'Master Class Seminar: Creating Happiness: The…', href: '/advanced-programs/master-class-series/creating-happiness-the-sheer-joy-of-being-alive' },
      ],
    };

    if (!docId) {
      const created = await strapi.documents('api::site-navigation.site-navigation').create({
        data: data as never,
        locale,
        status: 'published',
      });
      docId = created.documentId;
    } else {
      await strapi.documents('api::site-navigation.site-navigation').update({
        documentId: docId,
        locale,
        data: data as never,
        status: 'published',
      });
    }
  }
  strapi.log.info(`[bootstrap] Created site navigation in ${SEED_LOCALES.length} locales`);
}

// ---------------------------------------------------------------------------

function paragraphToBlocks(text: string) {
  // Strapi blocks rich text — minimum viable shape for a single paragraph
  return [
    {
      type: 'paragraph',
      children: [{ type: 'text', text }],
    },
  ];
}
