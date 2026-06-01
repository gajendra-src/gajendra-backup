import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.question-callout" }>;
type RichBlock = { type: string; children: { text?: string }[] };

const BG_CLASS: Record<Block["background_style"], string> = {
  limestone: "bg-brand-cream",
  "dust-purple": "bg-[#a89dc8]",
  default: "bg-white",
};

export function QuestionCallout({ block }: { block: Block }) {
  const body = (block.body as RichBlock[]) ?? [];
  const alignClass = block.alignment === "left" ? "text-left" : "text-center max-w-3xl mx-auto";
  return (
    <section className={`py-16 ${BG_CLASS[block.background_style]}`}>
      <Container>
        <div className={alignClass}>
          <h2 className="text-2xl md:text-4xl text-brand-navy font-bold leading-tight">
            {block.question}
          </h2>
          {body.length > 0 && (
            <div className="prose prose-lg mt-6 max-w-none">
              {body.map((b, i) => (
                <p key={i} className="text-brand-ink leading-relaxed">
                  {b.children?.map((c) => c.text).join("")}
                </p>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
