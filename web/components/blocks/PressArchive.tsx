import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { mediaUrl } from "@/lib/strapi";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.press-archive" }>;

function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export function PressArchive({ block }: { block: Block }) {
  const articles = block.articles ?? [];
  const showThumb = block.show_hero_thumbnail !== false;
  const showSource = block.show_source_publication !== false;

  return (
    <section className="py-16 bg-white">
      <Container size="narrow">
        {(block.heading || block.intro) && (
          <div className="mb-10">
            {block.heading && (
              <h2 className="text-3xl text-brand-navy mb-3">{block.heading}</h2>
            )}
            {block.intro && <p className="text-brand-muted leading-relaxed">{block.intro}</p>}
          </div>
        )}

        {articles.length === 0 ? (
          <p className="text-brand-muted italic">No items to display.</p>
        ) : (
          <ul className="divide-y divide-brand-stone">
            {articles.map((a) => {
              const thumbUrl = showThumb ? mediaUrl(a.hero_image) : null;
              return (
                <li key={a.id} className="py-6 flex gap-5 items-start">
                  {thumbUrl && (
                    <Link
                      href={`/news/${a.slug}`}
                      className="shrink-0 w-24 h-24 bg-brand-cream rounded-sm overflow-hidden"
                    >
                      <img src={thumbUrl} alt="" className="w-full h-full object-cover" />
                    </Link>
                  )}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/news/${a.slug}`}
                      className="block text-lg font-bold text-brand-navy hover:text-brand-gold"
                    >
                      {a.title}
                    </Link>
                    <div className="text-xs text-brand-muted mt-1 flex flex-wrap gap-x-3 gap-y-1">
                      {showSource && a.external_publication && (
                        <span>{a.external_publication}</span>
                      )}
                      {a.published_at_override && <span>{formatDate(a.published_at_override)}</span>}
                    </div>
                    {a.summary && (
                      <p className="text-sm text-brand-muted leading-relaxed mt-2 line-clamp-2">
                        {a.summary}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {block.archive_link_label && block.archive_link_url && (
          <div className="mt-10 text-center">
            <Link
              href={block.archive_link_url}
              className="inline-block text-sm font-bold text-brand-navy border-b-2 border-brand-gold pb-1 hover:text-brand-gold"
            >
              {block.archive_link_label} →
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
