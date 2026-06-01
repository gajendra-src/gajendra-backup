import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { mediaUrl, type PageBlock } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type Block = Extract<PageBlock, { __component: "blocks.related-links" }>;

// "After The Forum — A World of Possibilities" style cards:
//   - Large image (full-bleed, ~300px tall) on TOP
//   - Green text-link title
//   - Body paragraph below
// Matches the live landmarkworldwide.com layout per Q16 of the pixel-perfect
// review.
export function RelatedLinks({ block, locale }: { block: Block; locale: Locale }) {
  // `intro` is optional on the block; the type union may not have it
  // declared yet so we widen at the use site.
  const intro = (block as { intro?: string }).intro;

  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl text-brand-navy">{block.heading}</h2>
          {intro && (
            <p className="mt-5 text-brand-ink leading-relaxed">{intro}</p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {block.links?.map((l) => {
            const href = resolveCta(l.link, locale);
            const imageUrl = mediaUrl(l.image);
            return (
              <article key={l.id} className="flex flex-col">
                {imageUrl && (
                  <Link
                    href={href}
                    className="block relative w-full overflow-hidden mb-5"
                    style={{ aspectRatio: "16 / 11" }}
                    aria-label={l.heading}
                  >
                    <Image
                      src={imageUrl}
                      alt={l.heading}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                )}
                <Link
                  href={href}
                  className="text-lg font-bold text-brand-gold hover:text-brand-gold-dark hover:underline transition-colors mb-3"
                >
                  {l.heading}
                </Link>
                {l.description && (
                  <p className="text-base text-brand-ink leading-relaxed">{l.description}</p>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function resolveCta(
  link: { kind: string; external_url?: string; anchor_id?: string },
  locale: string,
): string {
  if (link.kind === "external" && link.external_url) return link.external_url;
  if (link.kind === "anchor" && link.anchor_id) return `#${link.anchor_id}`;
  return `/${locale}`;
}
