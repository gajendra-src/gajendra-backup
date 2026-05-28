import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type CtaBlock = Extract<PageBlock, { __component: "blocks.cta-group" }>;

export function CtaGroup({ block, locale }: { block: CtaBlock; locale: Locale }) {
  const bg =
    block.background_style === "accent"
      ? "bg-brand-gold text-brand-navy"
      : block.background_style === "muted"
      ? "bg-brand-cream text-brand-navy"
      : "bg-brand-navy text-white";

  const subTextClass =
    block.background_style === "accent" || block.background_style === "muted"
      ? "text-brand-navy/80"
      : "text-white/80";

  return (
    <section className={`py-20 ${bg}`}>
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          {block.heading && (
            <h2 className={`text-4xl md:text-5xl ${block.background_style === "accent" || block.background_style === "muted" ? "text-brand-navy" : "text-white"}`}>
              {block.heading}
            </h2>
          )}
          {block.subheading && (
            <p className={`mt-4 text-lg ${subTextClass}`}>{block.subheading}</p>
          )}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {block.ctas?.map((cta) => (
              <Button
                key={cta.id}
                href={resolveCta(cta.link, locale)}
                external={cta.link.kind === "external"}
                variant={block.background_style === "accent" ? "primary" : "tertiary"}
                size="lg"
              >
                {cta.link.label}
              </Button>
            ))}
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
