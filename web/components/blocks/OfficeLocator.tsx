import { Container } from "@/components/ui/Container";
import type { PageBlock, OfficeEntry } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.office-locator" }>;

const REGION_LABEL: Record<string, string> = {
  "north-america": "North America",
  "south-america": "South America",
  europe: "Europe",
  "asia-pacific": "Asia Pacific",
  africa: "Africa",
  "middle-east": "Middle East",
};

function groupByRegion(offices: OfficeEntry[]): Record<string, OfficeEntry[]> {
  const out: Record<string, OfficeEntry[]> = {};
  for (const o of offices) {
    if (!o.active) continue;
    (out[o.region] ||= []).push(o);
  }
  for (const r of Object.keys(out)) {
    out[r].sort((a, b) => (a.sort_order ?? 100) - (b.sort_order ?? 100));
  }
  return out;
}

export function OfficeLocator({ block }: { block: Block }) {
  const offices = block.offices ?? [];
  if (offices.length === 0) return null;
  const groups = groupByRegion(offices);
  return (
    <section className="py-16 bg-white">
      <Container>
        {(block.heading || block.intro) && (
          <div className="text-center mb-10 max-w-3xl mx-auto">
            {block.heading && <h2 className="text-3xl md:text-4xl text-brand-navy">{block.heading}</h2>}
            {block.intro && <p className="mt-4 text-brand-muted">{block.intro}</p>}
          </div>
        )}
        <div className="space-y-12">
          {Object.entries(groups).map(([region, regionOffices]) => (
            <div key={region}>
              <h3 className="text-xl text-brand-navy font-bold mb-6 pb-2 border-b border-brand-cream">
                {REGION_LABEL[region] ?? region}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regionOffices.map((o) => (
                  <div key={o.id}>
                    <h4 className="text-base font-bold text-brand-navy mb-1">{o.name}</h4>
                    {o.country && <p className="text-xs uppercase tracking-wider text-brand-gold mb-2">{o.country}</p>}
                    {o.address && (
                      <p className="text-sm text-brand-ink whitespace-pre-line leading-relaxed mb-2">{o.address}</p>
                    )}
                    {o.phone && <p className="text-sm text-brand-ink"><span className="font-bold">Tel:</span> {o.phone}</p>}
                    {o.email && (
                      <p className="text-sm">
                        <a className="text-brand-gold hover:underline" href={`mailto:${o.email}`}>{o.email}</a>
                      </p>
                    )}
                    {o.website_url && (
                      <p className="text-sm mt-1">
                        <a className="text-brand-gold hover:underline" href={o.website_url} target="_blank" rel="noopener">
                          Visit website →
                        </a>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
