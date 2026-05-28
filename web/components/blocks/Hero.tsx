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
  const videoBg = block.video_bg as { wistia_id?: string; external_url?: string; title?: string } | undefined;
  const isVideo = block.variant === "video-bg" && (videoBg?.external_url || videoBg?.wistia_id);

  return (
    <section className="relative overflow-hidden bg-brand-navy">
      {isVideo && videoBg?.external_url ? (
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

      {/* Gradient scrim — keeps text readable on top of busy video/imagery */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/85 via-brand-navy/45 to-brand-navy/10" />

      <Container size="wide">
        <div className="relative py-32 md:py-48 lg:py-56 max-w-3xl">
          {block.eyebrow && (
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold mb-6 drop-shadow">
              {block.eyebrow}
            </p>
          )}

          <GrowthBookHeroHeadline
            defaultHeadline={block.headline}
            experimentKey={block.primary_cta?.experiment_key}
            locale={locale}
          />

          {block.subheading && (
            <p className="mt-8 text-lg sm:text-xl text-white/90 max-w-2xl leading-relaxed drop-shadow">
              {block.subheading}
            </p>
          )}

          <div className="mt-10 flex flex-wrap gap-4">
            {block.primary_cta && (
              <Button
                href={resolveCta(block.primary_cta.link, locale)}
                external={block.primary_cta.link.kind === "external"}
                variant="tertiary"
                size="lg"
                experimentKey={block.primary_cta.experiment_key}
              >
                {block.primary_cta.link.label}
              </Button>
            )}
            {block.secondary_cta && (
              <Button
                href={resolveCta(block.secondary_cta.link, locale)}
                external={block.secondary_cta.link.kind === "external"}
                variant="secondary"
                size="lg"
                className="!border-white !text-white hover:!bg-white hover:!text-brand-navy"
              >
                {block.secondary_cta.link.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function resolveCta(link: { kind: string; external_url?: string; anchor_id?: string }, locale: string): string {
  if (link.kind === "external" && link.external_url) return link.external_url;
  if (link.kind === "anchor" && link.anchor_id) return `#${link.anchor_id}`;
  return `/${locale}`;
}
