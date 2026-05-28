import type { PageBlock, GlobalSettingsEntry } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

import { Hero } from "./Hero";
import { StatCallout } from "./StatCallout";
import { ValuePillars } from "./ValuePillars";
import { ProgramGrid } from "./ProgramGrid";
import { TestimonialCarousel } from "./TestimonialCarousel";
import { CtaGroup } from "./CtaGroup";
import { RichText } from "./RichText";
import { TwoColumn } from "./TwoColumn";
import { CoachGrid } from "./CoachGrid";
import { FaqAccordion } from "./FaqAccordion";
import { VideoEmbed } from "./VideoEmbed";
import { CourseDetails } from "./CourseDetails";
import { ExpertOpinions } from "./ExpertOpinions";
import { RelatedLinks } from "./RelatedLinks";
import { ScheduleWidget } from "./ScheduleWidget";
import { FeaturePanel } from "./FeaturePanel";

export function BlockRenderer({
  block,
  locale,
  globals,
}: {
  block: PageBlock;
  locale: Locale;
  globals: GlobalSettingsEntry | null;
}) {
  switch (block.__component) {
    case "blocks.hero":                return <Hero block={block} locale={locale} />;
    case "blocks.stat-callout":        return <StatCallout block={block} globals={globals} />;
    case "blocks.value-pillars":       return <ValuePillars block={block} />;
    case "blocks.program-grid":        return <ProgramGrid block={block} locale={locale} />;
    case "blocks.testimonial-carousel":return <TestimonialCarousel block={block} locale={locale} />;
    case "blocks.cta-group":           return <CtaGroup block={block} locale={locale} />;
    case "blocks.rich-text":           return <RichText block={block} />;
    case "blocks.two-column":          return <TwoColumn block={block} locale={locale} />;
    case "blocks.coach-grid":          return <CoachGrid block={block} />;
    case "blocks.faq-accordion":       return <FaqAccordion block={block} />;
    case "blocks.video-embed":         return <VideoEmbed block={block} />;
    case "blocks.course-details":      return <CourseDetails block={block} />;
    case "blocks.expert-opinions":     return <ExpertOpinions block={block} />;
    case "blocks.related-links":       return <RelatedLinks block={block} locale={locale} />;
    case "blocks.schedule-widget":     return <ScheduleWidget block={block} />;
    case "blocks.feature-panel":       return <FeaturePanel block={block} locale={locale} />;
    default:
      return null;
  }
}
