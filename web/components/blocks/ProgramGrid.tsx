import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { mediaUrl, type PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type ProgramGridBlock = Extract<PageBlock, { __component: "blocks.program-grid" }>;

export function ProgramGrid({
  block,
  locale,
}: {
  block: ProgramGridBlock;
  locale: Locale;
}) {
  const layoutClass =
    block.layout === "grid-2"
      ? "md:grid-cols-2"
      : block.layout === "list"
      ? "md:grid-cols-1 md:max-w-3xl mx-auto"
      : "md:grid-cols-3";

  return (
    <section id="programs" className="py-24 bg-brand-cream">
      <Container>
        {(block.heading || block.intro) && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            {block.heading && (
              <h2 className="landmark-rule inline-block text-4xl md:text-5xl text-brand-navy">
                {block.heading}
              </h2>
            )}
            {block.intro && (
              <p className="mt-6 text-lg text-brand-muted leading-relaxed">{block.intro}</p>
            )}
          </div>
        )}

        <div className={`grid grid-cols-1 ${layoutClass} gap-8`}>
          {block.programs?.map((prog) => {
            // Prefer the per-locale override when set so visitors see
            // culturally-appropriate program imagery in their locale.
            const heroUrl = mediaUrl(prog.hero_image_override) ?? mediaUrl(prog.hero_image);
            return (
              <Link
                key={prog.id}
                href={`/${locale}/programs/${prog.slug}`}
                className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {heroUrl && (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={heroUrl}
                      alt={prog.hero_image?.alternativeText ?? prog.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/30 to-transparent" />
                  </div>
                )}
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <span className="text-xs uppercase tracking-[0.16em] text-brand-gold font-medium mb-3">
                    {prog.category}
                  </span>
                  <h3 className="text-2xl mb-3 text-brand-navy group-hover:text-brand-navy-light transition-colors">
                    {prog.title}
                  </h3>
                  {block.show_descriptions && prog.summary && (
                    <p className="text-brand-muted leading-relaxed mb-6 flex-1">{prog.summary}</p>
                  )}
                  {block.show_cta_per_card && (
                    <span className="text-sm font-semibold text-brand-navy inline-flex items-center gap-2 mt-auto">
                      Learn more <span aria-hidden className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
