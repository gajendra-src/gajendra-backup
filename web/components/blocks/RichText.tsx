import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.rich-text" }>;

export function RichText({ block }: { block: Block }) {
  const blocks = (block.body as { type: string; children: { text?: string }[] }[]) ?? [];
  const size = block.width === "narrow" ? "narrow" : block.width === "wide" ? "wide" : "default";
  return (
    <section className="py-16 bg-white">
      <Container size={size}>
        <div className={`prose prose-lg max-w-none ${block.align === "center" ? "text-center" : ""}`}>
          {blocks.map((b, i) => (
            <p key={i} className="text-brand-ink leading-relaxed mb-4">
              {b.children?.map(c => c.text).join("")}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
