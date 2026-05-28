import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type PillarBlock = Extract<PageBlock, { __component: "blocks.value-pillars" }>;

// Minimal card style matching landmarkworldwide.com: clean limestone cards
// with title + body text only, no icons. Cards sit on the cream section.
export function ValuePillars({ block }: { block: PillarBlock }) {
  return (
    <section id="about" className="py-20 bg-brand-cream">
      <Container>
        {block.heading && (
          <div className="text-center mb-14">
            <span className="block w-12 h-px bg-brand-gold mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl text-brand-navy">
              {block.heading}
            </h2>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {block.pillars?.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-brand-stone/60 p-7 md:p-8"
            >
              <h3 className="text-lg font-bold text-brand-navy mb-3">{p.heading}</h3>
              <p className="text-brand-muted leading-relaxed text-sm">{p.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
