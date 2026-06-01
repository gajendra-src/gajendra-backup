import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { mediaUrl, type PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.faculty-grid" }>;

export function FacultyGrid({ block }: { block: Block }) {
  const leaders = block.leaders ?? [];
  if (leaders.length === 0) return null;
  const shown = leaders.slice(0, block.max_items ?? 24);
  return (
    <section className="py-16 bg-white">
      <Container>
        {(block.heading || block.intro) && (
          <div className="text-center mb-10 max-w-3xl mx-auto">
            {block.heading && <h2 className="text-3xl md:text-4xl text-brand-navy">{block.heading}</h2>}
            {block.intro && <p className="mt-4 text-brand-muted leading-relaxed">{block.intro}</p>}
          </div>
        )}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {shown.map((l) => {
            const photo = mediaUrl(l.photo);
            return (
              <div key={l.id} className="text-center">
                {photo && (
                  <Image
                    src={photo}
                    alt={l.name}
                    width={160}
                    height={160}
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover mx-auto mb-4 ring-4 ring-brand-cream"
                  />
                )}
                <h3 className="text-base text-brand-navy font-bold">{l.name}</h3>
                {l.title && (
                  <p className="text-xs text-brand-gold uppercase tracking-wider mt-1">{l.title}</p>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
