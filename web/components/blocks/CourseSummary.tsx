import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.course-summary" }>;

// Strapi "blocks" field shape — paragraph blocks with children text nodes.
type RichBlock = { type: string; children: { text?: string }[] };

function paragraphs(value: unknown): RichBlock[] {
  if (!value) return [];
  return value as RichBlock[];
}

function P({ blocks }: { blocks: RichBlock[] }) {
  if (blocks.length === 0) return null;
  return (
    <div className="prose prose-lg max-w-none">
      {blocks.map((b, i) => (
        <p key={i} className="text-brand-ink leading-relaxed mb-4">
          {b.children?.map((c) => c.text).join("")}
        </p>
      ))}
    </div>
  );
}

export function CourseSummary({ block }: { block: Block }) {
  const body = paragraphs(block.body);
  const schedule = paragraphs(block.schedule_text);
  const leaders = paragraphs(block.leaders_text);
  const additional = paragraphs(block.additional_info_text);
  const outcomes = block.outcomes ?? [];
  return (
    <section className="py-16 bg-white">
      <Container size="narrow">
        <h2 className="text-3xl md:text-4xl text-brand-navy mb-6">{block.heading}</h2>

        <P blocks={body} />

        {outcomes.length > 0 && (
          <div className="mt-6">
            {block.outcomes_heading && (
              <h3 className="text-xl text-brand-navy mb-3 font-bold">{block.outcomes_heading}</h3>
            )}
            <ul className="list-disc pl-6 space-y-2 text-brand-ink">
              {outcomes.map((item, i) => (
                <li key={i} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </div>
        )}

        {schedule.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xl text-brand-navy mb-3 font-bold">
              {block.schedule_heading ?? "Course Schedule"}
            </h3>
            <P blocks={schedule} />
          </div>
        )}

        {leaders.length > 0 && (
          <div className="mt-10">
            {block.leaders_heading && (
              <h3 className="text-xl text-brand-navy mb-3 font-bold">{block.leaders_heading}</h3>
            )}
            <P blocks={leaders} />
          </div>
        )}

        {additional.length > 0 && (
          <div className="mt-10">
            {block.additional_info_heading && (
              <h3 className="text-xl text-brand-navy mb-3 font-bold">{block.additional_info_heading}</h3>
            )}
            <P blocks={additional} />
          </div>
        )}
      </Container>
    </section>
  );
}
