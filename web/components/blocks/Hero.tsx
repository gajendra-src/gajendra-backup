import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { mediaUrl, type PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type HeroBlock = Extract<PageBlock, { __component: "blocks.hero" }>;

// Fallback hero video — only used by the homepage `video-bg` variant when
// no explicit video is configured.
const FALLBACK_HERO_VIDEO =
  "https://videos.pexels.com/video-files/2169307/2169307-hd_1920_1080_30fps.mp4";

export function Hero({ block, locale }: { block: HeroBlock; locale: Locale }) {
  const variant = block.variant ?? "default";

  // `left-aligned` and `minimal` variants are the inner-page hero used by
  // /about-us, /privacypolicy, /the-landmark-forum/syllabus, etc.: a limestone
  // band, left-aligned text, no centered uppercase styling. Distinct from the
  // `default` / `video-bg` homepage hero.
  if (variant === "left-aligned" || variant === "minimal") {
    return <LeftAlignedHero block={block} locale={locale} />;
  }

  return <VideoOverlayHero block={block} locale={locale} />;
}

function LeftAlignedHero({ block, locale }: { block: HeroBlock; locale: Locale }) {
  const ctaHref = block.primary_cta ? resolveCta(block.primary_cta.link, locale) : null;
  const imageUrl = mediaUrl(block.image);
  return (
    <section className="relative bg-brand-cream py-12 md:py-16 lg:py-20">
      <Container>
        <div className={`grid ${imageUrl ? "lg:grid-cols-2 gap-10 items-center" : "max-w-4xl"}`}>
          <div>
            {block.eyebrow && (
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
                {block.eyebrow}
              </p>
            )}
            <h1 className="text-3xl md:text-5xl text-brand-navy font-bold leading-tight mb-4">
              {block.headline}
            </h1>
            {block.subheading && (
              <p className="text-base md:text-lg text-brand-ink leading-relaxed max-w-2xl">
                {block.subheading}
              </p>
            )}
            {ctaHref && (
              <div className="mt-6">
                <Button
                  href={ctaHref}
                  external={block.primary_cta?.link.kind === "external"}
                  variant="primary"
                  size="md"
                >
                  {block.primary_cta?.link.label ?? "Learn more"}
                </Button>
              </div>
            )}
          </div>
          {imageUrl && (
            <div className="relative aspect-[16/10] w-full overflow-hidden hidden lg:block">
              <Image src={imageUrl} alt={block.image?.alternativeText ?? ""} fill sizes="50vw" className="object-cover" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function VideoOverlayHero({ block, locale }: { block: HeroBlock; locale: Locale }) {
  const imageUrl = mediaUrl(block.image);
  const focal = block.image_focal_point ?? "center";
  const videoBg = block.video_bg as
    | { wistia_id?: string; external_url?: string; iframe_url?: string; title?: string }
    | undefined;

  const videoSrc = videoBg?.external_url ?? FALLBACK_HERO_VIDEO;
  const useIframe = !!videoBg?.iframe_url;
  const ctaHref = block.primary_cta ? resolveCta(block.primary_cta.link, locale) : null;

  return (
    <section className="relative overflow-hidden bg-brand-navy">
      {useIframe && videoBg?.iframe_url ? (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <iframe
            src={videoBg.iframe_url}
            title={videoBg.title ?? "Hero video"}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] h-[56.25vw] min-w-full min-h-full border-0"
          />
        </div>
      ) : (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={imageUrl ?? undefined}
          className="absolute inset-0 w-full h-full object-cover"
          aria-label={videoBg?.title ?? "Hero video"}
        >
          <source src={videoSrc} type="video/mp4" />
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={block.image?.alternativeText ?? ""}
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: focal }}
            />
          )}
        </video>
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/60" />

      <div className="relative min-h-[480px] md:min-h-[600px] lg:min-h-[640px] flex items-center justify-center">
        {block.headline && (
          <h1
            className="relative z-10 text-center text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-wide px-6 max-w-5xl"
            style={{ color: "white", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}
          >
            {block.headline}
          </h1>
        )}

        {ctaHref ? (
          <div className="absolute bottom-8 right-6 md:bottom-12 md:right-12">
            <Button
              href={ctaHref}
              external={block.primary_cta?.link.kind === "external"}
              variant="tertiary"
              size="lg"
              shape="pill"
              experimentKey={block.primary_cta?.experiment_key}
            >
              {block.primary_cta?.link.label ?? "Discover The Forum"}
            </Button>
          </div>
        ) : (
          <div className="absolute bottom-8 right-6 md:bottom-12 md:right-12">
            <Button
              href={locale === "en" ? "/the-landmark-forum" : `/de/the-landmark-forum`}
              variant="tertiary"
              size="lg"
              shape="pill"
            >
              Discover The Forum
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

function resolveCta(
  link: { kind: string; external_url?: string; anchor_id?: string },
  locale: string,
): string {
  if (link.kind === "external" && link.external_url) return link.external_url;
  if (link.kind === "anchor" && link.anchor_id) return `#${link.anchor_id}`;
  return `/${locale}`;
}
