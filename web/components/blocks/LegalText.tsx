import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.legal-text" }>;

type RichNode = {
  type: string;
  level?: number;
  children: { text?: string; bold?: boolean; italic?: boolean }[];
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function renderNode(node: RichNode, i: number, anchored: boolean) {
  const text = node.children?.map((c) => c.text).join("") ?? "";
  if (node.type === "heading") {
    const level = Math.min(6, Math.max(2, (node.level ?? 2) + 1));
    const id = anchored ? slugify(text) : undefined;
    const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;
    return (
      <Tag key={i} id={id} className="text-xl font-bold text-brand-navy mt-8 mb-3">
        {text}
      </Tag>
    );
  }
  return (
    <p key={i} className="text-brand-ink leading-relaxed mb-4">
      {text}
    </p>
  );
}

export function LegalText({ block }: { block: Block }) {
  const lc = block.legal_content;
  if (!lc) {
    return (
      <section className="py-12 bg-white">
        <Container size="narrow">
          <p className="text-brand-muted italic">No legal content available for this locale.</p>
        </Container>
      </section>
    );
  }

  const body = (lc.body as RichNode[]) ?? [];

  return (
    <section className="py-12 bg-white">
      <Container size="narrow">
        <header className="mb-8 pb-6 border-b border-brand-stone">
          <h1 className="text-3xl text-brand-navy">{lc.title}</h1>
          {block.show_effective_date && lc.effective_date && (
            <p className="text-sm text-brand-muted mt-2">
              Effective: {new Date(lc.effective_date).toLocaleDateString()}
            </p>
          )}
          {block.show_legal_owner && lc.legal_owner && (
            <p className="text-sm text-brand-muted mt-1">Responsible: {lc.legal_owner}</p>
          )}
        </header>
        <div className="prose prose-lg max-w-none">
          {body.map((node, i) => renderNode(node, i, block.render_anchored_sections !== false))}
        </div>
      </Container>
    </section>
  );
}
