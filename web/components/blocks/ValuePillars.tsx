import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type PillarBlock = Extract<PageBlock, { __component: "blocks.value-pillars" }>;

// Three-column value-prop block matching landmarkworldwide.com.
// Per Q9 from pixel-perfect review: NO heading above the cards on the live
// site — cards render directly. We still conditionally render `block.heading`
// if a non-empty value is set, but the seed deliberately doesn't set one for
// the homepage so the cards stand alone.
export function ValuePillars({ block }: { block: PillarBlock }) {
  return (
    <section id="about" className="py-20 bg-brand-cream">
      <Container>
        {block.heading && (
          <div className="text-center mb-14">
            <span className="block w-12 h-px bg-brand-gold mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl text-brand-navy">{block.heading}</h2>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {block.pillars?.map((p) => (
            <div key={p.id} className="bg-white border border-brand-stone/60 p-7 md:p-8">
              <h3 className="text-lg font-bold text-brand-navy mb-3">{p.heading}</h3>
              {/* Description can be rendered with embedded italic when the seed
                  wraps a span in <em>…</em>; React's dangerouslySetInnerHTML
                  isn't used here — instead we render via a simple emphasis
                  parser that converts "<em>…</em>" sequences into styled spans. */}
              <p className="text-brand-ink leading-relaxed text-base">
                {renderWithItalics(p.description)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// Splits text on <em>…</em> markers and renders matched segments as italics.
// Used so seed copy can include "<em>quoted</em>" portions without HTML
// injection risk. Anything outside the markers is plain text.
function renderWithItalics(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let remaining = text ?? "";
  let i = 0;
  while (remaining.length > 0) {
    const openIdx = remaining.indexOf("<em>");
    if (openIdx === -1) {
      parts.push(remaining);
      break;
    }
    if (openIdx > 0) parts.push(remaining.slice(0, openIdx));
    const closeIdx = remaining.indexOf("</em>", openIdx + 4);
    if (closeIdx === -1) {
      parts.push(remaining.slice(openIdx));
      break;
    }
    const inside = remaining.slice(openIdx + 4, closeIdx);
    parts.push(
      <em key={i++} className="italic text-brand-navy">
        {inside}
      </em>,
    );
    remaining = remaining.slice(closeIdx + 5);
  }
  return <>{parts}</>;
}
