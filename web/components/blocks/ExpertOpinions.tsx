import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.expert-opinions" }>;

export function ExpertOpinions({ block }: { block: Block }) {
  const experts = block.experts ?? [];
  return (
    <section className="py-20 bg-brand-cream">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl text-brand-navy">{block.heading}</h2>
          {block.intro && <p className="mt-4 text-brand-muted max-w-2xl mx-auto">{block.intro}</p>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experts.map(e => (
            <div key={e.id} className="bg-white p-8 rounded-lg shadow-sm">
              <p className="font-serif text-lg text-brand-navy leading-snug mb-6">"{e.quote}"</p>
              <div className="text-sm">
                <div className="font-semibold text-brand-navy">{e.expert_name}</div>
                <div className="text-brand-muted">{e.expert_title} {e.expert_institution && `· ${e.expert_institution}`}</div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
