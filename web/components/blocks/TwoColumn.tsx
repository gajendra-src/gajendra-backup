import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { mediaUrl, type PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type Block = Extract<PageBlock, { __component: "blocks.two-column" }>;

export function TwoColumn({ block, locale }: { block: Block; locale: Locale }) {
  const bg = block.background_style === "muted" ? "bg-brand-cream" : "bg-white";
  const imageUrl = mediaUrl(block.media?.image);
  const body = (block.body as { children: { text?: string }[] }[]) ?? [];
  const mediaFirst = block.media_position === "left";

  return (
    <section className={`py-20 ${bg}`}>
      <Container>
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${mediaFirst ? "" : "md:flex-row-reverse"}`}>
          {mediaFirst && imageUrl && (
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image src={imageUrl} alt={block.media?.alt_text ?? ""} fill sizes="50vw" className="object-cover" />
            </div>
          )}
          <div>
            <h2 className="text-3xl md:text-4xl text-brand-navy mb-6">{block.heading}</h2>
            <div className="prose prose-lg text-brand-muted">
              {body.map((p, i) => (
                <p key={i}>{p.children?.map(c => c.text).join("")}</p>
              ))}
            </div>
            {block.cta && (
              <div className="mt-6">
                <Button href={resolveCta(block.cta.link, locale)} external={block.cta.link.kind === "external"} variant="primary">
                  {block.cta.link.label}
                </Button>
              </div>
            )}
          </div>
          {!mediaFirst && imageUrl && (
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image src={imageUrl} alt={block.media?.alt_text ?? ""} fill sizes="50vw" className="object-cover" />
            </div>
          )}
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
