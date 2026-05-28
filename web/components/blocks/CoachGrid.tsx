import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { mediaUrl, type PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.coach-grid" }>;

export function CoachGrid({ block }: { block: Block }) {
  const coaches = block.coaches ?? [];
  if (coaches.length === 0) return null;
  return (
    <section className="py-20 bg-white">
      <Container>
        {block.heading && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-brand-navy">{block.heading}</h2>
            {block.intro && <p className="mt-4 text-brand-muted max-w-2xl mx-auto">{block.intro}</p>}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coaches.slice(0, block.max_items).map(coach => {
            const photo = mediaUrl(coach.photo);
            return (
              <div key={coach.id} className="text-center bg-brand-cream p-8 rounded-lg">
                {photo && (
                  <Image
                    src={photo}
                    alt={coach.name}
                    width={120}
                    height={120}
                    className="w-30 h-30 rounded-full object-cover mx-auto mb-6 ring-4 ring-white"
                  />
                )}
                <h3 className="text-xl text-brand-navy mb-1">{coach.name}</h3>
                <p className="text-sm text-brand-gold uppercase tracking-wider mb-4">{coach.title}</p>
                {coach.bio ? (
                  <p className="text-sm text-brand-muted">
                    {((coach.bio as { children: { text?: string }[] }[])?.[0]?.children?.map(c => c.text).join("")) ?? ""}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
