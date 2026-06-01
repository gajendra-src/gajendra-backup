import { Container } from "@/components/ui/Container";
import { mediaUrl } from "@/lib/strapi";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.benefit-grid" }>;

const LAYOUT_CLASSES: Record<string, string> = {
  "grid-2": "md:grid-cols-2",
  "grid-3": "md:grid-cols-3",
  "grid-4": "md:grid-cols-2 lg:grid-cols-4",
};

export function BenefitGrid({ block }: { block: Block }) {
  const layoutClass = LAYOUT_CLASSES[block.layout] ?? LAYOUT_CLASSES["grid-3"];

  return (
    <section className="py-20 bg-white">
      <Container>
        {(block.heading || block.intro) && (
          <div className="text-center mb-12 max-w-3xl mx-auto">
            {block.heading && (
              <h2 className="text-3xl md:text-4xl text-brand-navy mb-4">{block.heading}</h2>
            )}
            {block.intro && (
              <p className="text-brand-muted leading-relaxed">{block.intro}</p>
            )}
          </div>
        )}
        <div className={`grid grid-cols-1 gap-6 ${layoutClass}`}>
          {block.benefits?.map((b) => {
            const iconUrl = mediaUrl(b.icon);
            return (
              <div
                key={b.id}
                className="bg-brand-cream border border-brand-stone/60 p-6 md:p-7 rounded-sm"
              >
                {iconUrl && (
                  <div className="w-10 h-10 mb-4">
                    <img src={iconUrl} alt="" className="w-full h-full object-contain" />
                  </div>
                )}
                <h3 className="text-base font-bold text-brand-navy mb-2">{b.heading}</h3>
                <p className="text-brand-muted leading-relaxed text-sm">{b.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
