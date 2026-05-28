import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type Block = Extract<PageBlock, { __component: "blocks.related-links" }>;

export function RelatedLinks({ block, locale }: { block: Block; locale: Locale }) {
  return (
    <section className="py-16 bg-white">
      <Container>
        <h2 className="text-2xl text-brand-navy mb-8 text-center">{block.heading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {block.links?.map(l => (
            <Link key={l.id} href={resolveCta(l.link, locale)} className="block p-6 bg-brand-cream rounded-lg hover:bg-brand-stone transition-colors">
              <div className="font-semibold text-brand-navy mb-2">{l.heading}</div>
              {l.description && <div className="text-sm text-brand-muted">{l.description}</div>}
            </Link>
          ))}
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
