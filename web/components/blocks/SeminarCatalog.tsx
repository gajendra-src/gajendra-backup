import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { mediaUrl } from "@/lib/strapi";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.seminar-catalog" }>;

const LAYOUT_CLASSES: Record<string, string> = {
  "grid-3": "md:grid-cols-2 lg:grid-cols-3",
  "grid-2": "md:grid-cols-2",
  list: "",
};

export function SeminarCatalog({ block }: { block: Block }) {
  const seminars = block.seminars ?? [];
  const layoutClass = LAYOUT_CLASSES[block.layout] ?? LAYOUT_CLASSES["grid-3"];
  const isList = block.layout === "list";

  return (
    <section className="py-16 bg-brand-cream">
      <Container>
        {(block.heading || block.intro) && (
          <div className="text-center mb-10 max-w-3xl mx-auto">
            {block.heading && (
              <h2 className="text-3xl md:text-4xl text-brand-navy mb-3">{block.heading}</h2>
            )}
            {block.intro && <p className="text-brand-muted leading-relaxed">{block.intro}</p>}
          </div>
        )}

        {seminars.length === 0 ? (
          <p className="text-center text-brand-muted italic">No seminars to display.</p>
        ) : isList ? (
          <ul className="space-y-3 max-w-2xl mx-auto">
            {seminars.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/${s.slug}`}
                  className="block bg-white border border-brand-stone p-5 hover:border-brand-gold"
                >
                  <span className="font-bold text-brand-navy">{s.title}</span>
                  {s.summary && (
                    <span className="block text-sm text-brand-muted mt-1">{s.summary}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className={`grid grid-cols-1 gap-6 ${layoutClass}`}>
            {seminars.map((s) => {
              const imgUrl = mediaUrl(s.hero_image);
              return (
                <Link
                  key={s.id}
                  href={`/${s.slug}`}
                  className="group flex flex-col bg-white border border-brand-stone hover:border-brand-gold transition-colors"
                >
                  {imgUrl && (
                    <div className="aspect-[4/3] bg-brand-stone overflow-hidden">
                      <img
                        src={imgUrl}
                        alt={s.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-bold text-brand-navy text-base">{s.title}</h3>
                    {s.summary && (
                      <p className="text-sm text-brand-muted mt-2 line-clamp-3">{s.summary}</p>
                    )}
                    <span className="mt-4 text-xs font-bold text-brand-gold uppercase tracking-wide">
                      Course Details →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
