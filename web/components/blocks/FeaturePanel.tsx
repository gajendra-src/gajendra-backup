import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { mediaUrl, type PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type Block = Extract<PageBlock, { __component: "blocks.feature-panel" }>;

// Marquee panel matching landmarkworldwide.com's "The Forum" section:
// a coloured (violet by default) panel with a featured image overlay,
// big title + tagline + optional pinned CTA on the image, and a
// descriptive paragraph + two CTAs beneath the image.
export function FeaturePanel({ block, locale }: { block: Block; locale: Locale }) {
  const imageUrl = mediaUrl(block.image);

  const bgClass =
    block.background_style === "navy"
      ? "bg-brand-navy"
      : block.background_style === "muted"
      ? "bg-brand-cream"
      : "bg-[#695BAE]"; // violet — Landmark's purple

  const onDark = block.background_style !== "muted";
  const bodyText = (block.body as { children: { text?: string }[] }[]) ?? [];

  return (
    <section className={`relative ${bgClass}`}>
      {/* Thin dark teal band on top matching real Landmark */}
      <div className="h-3 bg-brand-navy" />

      <Container size="wide">
        <div className="py-10 md:py-16">
          {/* Image with overlay title + tagline + CTA, like the real Landmark
              Forum section. Slight overlap of image into the band above. */}
          {imageUrl && (
            <div className="relative -mt-16 mb-8 mx-auto max-w-5xl">
              <div className="relative aspect-[16/9] overflow-hidden shadow-2xl">
                <Image
                  src={imageUrl}
                  alt={block.image.alternativeText ?? block.overlay_title}
                  fill
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="object-cover"
                />
                {/* Gray-ish overlay on right half */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-black/30" />
                <div className="absolute inset-0 flex items-center justify-center md:justify-end px-6 md:px-12">
                  <div className="text-center md:text-left max-w-md">
                    <h2 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
                      {block.overlay_title}
                    </h2>
                    {block.overlay_tagline && (
                      <p className="mt-3 text-base md:text-lg text-white/95 drop-shadow">
                        {block.overlay_tagline}
                      </p>
                    )}
                    {block.overlay_cta && (
                      <div className="mt-6 flex justify-center md:justify-start">
                        <Button
                          href={resolveCta(block.overlay_cta.link, locale)}
                          external={block.overlay_cta.link.kind === "external"}
                          variant="tertiary"
                          size="sm"
                        >
                          {block.overlay_cta.link.label}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Descriptive paragraph + two CTAs centered below the image */}
          <div className="max-w-3xl mx-auto text-center pb-10">
            <div className={onDark ? "text-white/90" : "text-brand-muted"}>
              {bodyText.map((p, i) => (
                <p key={i} className="leading-relaxed">
                  {p.children?.map(c => c.text).join("")}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {block.primary_cta && (
                <Button
                  href={resolveCta(block.primary_cta.link, locale)}
                  external={block.primary_cta.link.kind === "external"}
                  variant="tertiary"
                  size="md"
                >
                  {block.primary_cta.link.label}
                </Button>
              )}
              {block.secondary_cta && (
                <Button
                  href={resolveCta(block.secondary_cta.link, locale)}
                  external={block.secondary_cta.link.kind === "external"}
                  variant="secondary"
                  size="md"
                  className="!bg-transparent !border-white !text-white hover:!bg-white hover:!text-[#695BAE] hover:!border-white"
                >
                  {block.secondary_cta.link.label}
                </Button>
              )}
            </div>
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
