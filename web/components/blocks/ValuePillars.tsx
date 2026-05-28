import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { mediaUrl, type PageBlock } from "@/lib/strapi";

type PillarBlock = Extract<PageBlock, { __component: "blocks.value-pillars" }>;

export function ValuePillars({ block }: { block: PillarBlock }) {
  return (
    <section id="about" className="py-24 bg-white">
      <Container>
        {block.heading && (
          <div className="text-center mb-16">
            <h2 className="landmark-rule inline-block text-4xl md:text-5xl text-brand-navy">
              {block.heading}
            </h2>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {block.pillars?.map((p) => {
            const iconUrl = mediaUrl(p.icon);
            return (
              <div key={p.id} className="text-center md:text-left">
                {iconUrl && (
                  <div className="mb-6 inline-block p-3 bg-brand-cream rounded-full md:rounded-md text-brand-navy">
                    <Image
                      src={iconUrl}
                      alt=""
                      width={48}
                      height={48}
                      className="w-12 h-12"
                    />
                  </div>
                )}
                <h3 className="text-2xl mb-3 text-brand-navy">{p.heading}</h3>
                <p className="text-brand-muted leading-relaxed">{p.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
