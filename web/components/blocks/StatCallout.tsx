import { Container } from "@/components/ui/Container";
import type { PageBlock, GlobalSettingsEntry } from "@/lib/strapi";

type StatBlock = Extract<PageBlock, { __component: "blocks.stat-callout" }>;

export function StatCallout({
  block,
  globals,
}: {
  block: StatBlock;
  globals: GlobalSettingsEntry | null;
}) {
  let figure = block.figure ?? "";
  let description = block.description ?? "";

  if (block.pull_from_global && globals) {
    if (block.global_key === "secondary") {
      figure = globals.brand_statistic_secondary_figure;
      description = globals.brand_statistic_secondary_description;
    } else {
      figure = globals.brand_statistic_main_figure;
      description = globals.brand_statistic_main_description;
    }
  }

  if (!figure) return null;

  return (
    <section className="py-20 bg-brand-cream">
      <Container>
        <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
          <div className="md:w-1/3">
            <div className="font-serif text-7xl md:text-8xl font-semibold text-brand-navy leading-none">
              {figure}
            </div>
          </div>
          <div className="md:flex-1">
            <p className="text-xl md:text-2xl font-serif text-brand-navy leading-snug max-w-2xl">
              {description}
            </p>
            {block.source_note && (
              <p className="mt-4 text-xs uppercase tracking-wider text-brand-muted">
                {block.source_note}
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
