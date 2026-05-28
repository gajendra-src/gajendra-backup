import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { mediaUrl, type PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";
import { GrowthBookHeroHeadline } from "@/lib/growthbook/HeroVariant";

type HeroBlock = Extract<PageBlock, { __component: "blocks.hero" }>;

export function Hero({ block, locale }: { block: HeroBlock; locale: Locale }) {
  const imageUrl = mediaUrl(block.image);
  const focal = block.image_focal_point ?? "center";
  const videoBg = block.video_bg as { wistia_id?: string; external_url?: string; iframe_url?: string; title?: string } | undefined;
  const isVideo = block.variant === "video-bg" && (videoBg?.iframe_url || videoBg?.external_url || videoBg?.wistia_id);

  return (
    <section className="relative overflow-hidden bg-brand-navy">
      {isVideo && videoBg?.iframe_url ? (
        // Iframe-embed videos (Vimeo / YouTube / Wistia public embed). Wrapped to
        // cover the section and overflow-clipped so the player UI never bleeds out.
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <iframe
            src={videoBg.iframe_url}
            title={videoBg.title ?? "Hero video"}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] h-[56.25vw] min-w-full min-h-full border-0"
          />
        </div>
      ) : isVideo && videoBg?.external_url ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={imageUrl ?? undefined}
          className="absolute inset-0 w-full h-full object-cover"
          aria-label={videoBg.title ?? "Hero video"}
        >
          <source src={videoBg.external_url} type="video/mp4" />
        </video>
      ) : imageUrl ? (
        <Image
          src={imageUrl}
          alt={block.image.alternativeText ?? ""}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: focal }}
        />
      ) : null}

      {/* Strong dark scrim — suppresses burned-in text in stock video and
          gives white headline guaranteed contrast on any image */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/80" />
      <div className="absolute inset-0 bg-black/25" />

      {/* Centered uppercase title overlay — matches landmarkworldwide.com's
          "FREEDOM & PEACE OF MIND" hero treatment */}
      <div className="relative min-h-[480px] md:min-h-[600px] lg:min-h-[640px] flex items-center justify-center">
        <div className="text-center px-6 max-w-5xl">
          {block.eyebrow && (
            <p
              style={{ textShadow: '0 1px 8px rgba(0,0,0,0.6)' }}
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold mb-6"
            >
              {block.eyebrow}
            </p>
          )}

          <div className="uppercase">
            <GrowthBookHeroHeadline
              defaultHeadline={block.headline}
              experimentKey={block.primary_cta?.experiment_key}
              locale={locale}
            />
          </div>

          {block.subheading && (
            <p className="mt-8 text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
              {block.subheading}
            </p>
          )}
        </div>

        {/* CTA pinned bottom-right of the hero, like the real Landmark site */}
        {block.primary_cta && (
          <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10">
            <Button
              href={resolveCta(block.primary_cta.link, locale)}
              external={block.primary_cta.link.kind === "external"}
              variant="tertiary"
              size="md"
              experimentKey={block.primary_cta.experiment_key}
            >
              {block.primary_cta.link.label}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

function resolveCta(link: { kind: string; external_url?: string; anchor_id?: string }, locale: string): string {
  if (link.kind === "external" && link.external_url) return link.external_url;
  if (link.kind === "anchor" && link.anchor_id) return `#${link.anchor_id}`;
  return `/${locale}`;
}
