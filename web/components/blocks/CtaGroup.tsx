import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type CtaBlock = Extract<PageBlock, { __component: "blocks.cta-group" }>;

export function CtaGroup({ block, locale }: { block: CtaBlock; locale: Locale }) {
  const onDark =
    block.background_style === "accent" ||
    block.background_style === "violet" ||
    block.background_style === "dust-purple" ||
    block.background_style === "navy" ||
    block.background_style === "default";

  const bg =
    block.background_style === "accent"
      ? "bg-brand-gold"
      : block.background_style === "violet"
      ? "bg-[#695BAE]"
      : block.background_style === "dust-purple"
      ? "bg-[#a89dc8]"
      : block.background_style === "muted"
      ? "bg-brand-cream"
      : block.background_style === "limestone"
      ? "bg-brand-cream"
      : "bg-brand-navy";

  const headingClass = onDark ? "text-white" : "text-brand-navy";
  const subTextClass = onDark ? "text-white/85" : "text-brand-muted";
  const ctaVariant: "tertiary" | "primary" = onDark ? "tertiary" : "primary";

  return (
    <section className={`py-20 ${bg}`}>
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          {block.heading && (
            <h2 className={`text-4xl md:text-5xl font-bold ${headingClass}`}>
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
                variant={ctaVariant}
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
