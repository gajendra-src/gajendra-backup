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

  return (
    <section className="relative bg-brand-navy text-white overflow-hidden">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={block.image.alternativeText ?? ""}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
          style={{ objectPosition: focal }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/40 via-brand-navy/60 to-brand-navy/95" />

      <Container>
        <div className="relative py-28 md:py-40 max-w-4xl">
          {block.eyebrow && (
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-brand-gold mb-6">
              {block.eyebrow}
            </p>
          )}

          <GrowthBookHeroHeadline
            defaultHeadline={block.headline}
            experimentKey={block.primary_cta?.experiment_key}
            locale={locale}
          />

          {block.subheading && (
            <p className="mt-8 text-lg sm:text-xl text-white/85 max-w-3xl leading-relaxed">
              {block.subheading}
            </p>
          )}

          <div className="mt-12 flex flex-wrap gap-4">
            {block.primary_cta && (
              <Button
                href={resolveCta(block.primary_cta.link, locale)}
                external={block.primary_cta.link.kind === "external"}
                variant="tertiary"
                size="lg"
                experimentKey={block.primary_cta.experiment_key}
              >
                {block.primary_cta.link.label} →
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
