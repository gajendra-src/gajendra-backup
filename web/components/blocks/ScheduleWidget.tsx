import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.schedule-widget" }>;

export function ScheduleWidget({ block }: { block: Block }) {
  return (
    <section className="py-16 bg-brand-cream">
      <Container size="narrow">
        <h2 className="text-2xl text-brand-navy mb-6 text-center">{block.heading}</h2>
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <p className="text-center text-brand-muted">
            Schedule data is sourced live from the external EC system.
          </p>
          <p className="text-center text-xs text-brand-muted mt-2">
            (Demo placeholder — EC API integration is out of scope for this prototype.)
          </p>
        </div>
      </Container>
    </section>
  );
}
