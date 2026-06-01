import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { mediaUrl, type PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type Block = Extract<PageBlock, { __component: "blocks.section-card-grid" }>;

export function SectionCardGrid({ block, locale }: { block: Block; locale: Locale }) {
  const cards = block.cards ?? [];
  if (cards.length === 0) return null;
  return (
    <section className="py-16 bg-white">
      <Container>
        {(block.heading || block.intro) && (
          <div className="text-center max-w-3xl mx-auto mb-10">
            {block.heading && <h2 className="text-3xl md:text-4xl text-brand-navy">{block.heading}</h2>}
            {block.intro && <p className="mt-5 text-brand-ink leading-relaxed">{block.intro}</p>}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((c) => {
            const href = resolveLink(c.link, locale);
            const img = mediaUrl(c.image);
            return (
              <Link key={c.id} href={href} className="group block">
                {img && (
                  <div className="relative w-full overflow-hidden mb-4" style={{ aspectRatio: "16 / 10" }}>
                    <Image
                      src={img}
                      alt={c.heading}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <h3 className="text-lg font-bold text-brand-gold group-hover:underline mb-2">
                  {c.heading}
                </h3>
                {c.description && (
                  <p className="text-sm text-brand-ink leading-relaxed">{c.description}</p>
                )}
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function resolveLink(
  link: { kind: string; internal_path?: string; external_url?: string; anchor_id?: string },
  locale: string,
): string {
  if (link.kind === "external" && link.external_url) return link.external_url;
  if (link.kind === "anchor" && link.anchor_id) return `#${link.anchor_id}`;
  if (link.internal_path) return link.internal_path;
  return `/${locale}`;
}
