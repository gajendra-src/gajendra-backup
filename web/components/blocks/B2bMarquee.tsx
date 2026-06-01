import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { mediaUrl, type PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type Block = Extract<PageBlock, { __component: "blocks.b2b-marquee" }>;

// Vanto Group / corporate marquee: dark-purple band with a left 1/3
// headline column and a right 2/3 grid of 2-4 cards on beige/cream.
// Cards can carry an optional diagonal corner badge (e.g. "Forbes 2025*").
const BG_CLASSES: Record<string, string> = {
  "dark-purple": "bg-[#3d3566]",
  navy:          "bg-brand-navy",
  teal:          "bg-brand-navy-light",
};

export function B2bMarquee({ block, locale }: { block: Block; locale: Locale }) {
  const bg = BG_CLASSES[block.background_style] ?? BG_CLASSES["dark-purple"];

  return (
    <section className={`${bg}`}>
      <Container size="wide">
        <div className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight" style={{ color: "white" }}>
              {block.left_heading}
            </h2>
            {block.left_subheading && (
              <p className="mt-5 text-white/85 leading-relaxed">{block.left_subheading}</p>
            )}
          </div>

          <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {block.cards?.map((card) => (
              <CardEl key={card.id} card={card} locale={locale} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function CardEl({
  card,
  locale,
}: {
  card: Block["cards"][number];
  locale: Locale;
}) {
  const bodyBlocks = (card.body as { children: { text?: string }[] }[]) ?? [];
  const badgeImg = mediaUrl(card.badge_image);

  return (
    <article className="relative bg-brand-cream p-7 md:p-8 overflow-hidden">
      {/* Diagonal corner badge — sits in the top-right, rotated 45° so it
          reads as a triangular ribbon. Optional. */}
      {(card.badge_text || badgeImg) && (
        <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden pointer-events-none">
          <div className="absolute top-5 -right-9 rotate-45 bg-brand-gold text-white text-xs font-bold uppercase tracking-wide px-12 py-1 shadow-md flex items-center justify-center gap-1">
            {badgeImg && (
              <img src={badgeImg} alt="" className="h-3 w-3 object-contain" />
            )}
            {card.badge_text}
          </div>
        </div>
      )}

      <h3 className="text-lg md:text-xl font-bold text-brand-navy mb-3">{card.heading}</h3>
      <div className="text-brand-ink text-base leading-relaxed mb-6">
        {bodyBlocks.map((p, i) => (
          <p key={i}>{p.children?.map((c) => c.text).join("")}</p>
        ))}
      </div>
      {card.cta && (
        <Button
          href={resolveCta(card.cta.link, locale)}
          external={card.cta.link.kind === "external"}
          variant="primary"
          shape="pill"
          size="md"
        >
          {card.cta.link.label}
        </Button>
      )}
    </article>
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
