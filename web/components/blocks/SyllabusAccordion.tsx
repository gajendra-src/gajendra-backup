"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.syllabus-accordion" }>;

function initialExpanded(mode: string, count: number): Set<number> {
  if (mode === "all") return new Set(Array.from({ length: count }, (_, i) => i));
  if (mode === "first" && count > 0) return new Set([0]);
  return new Set();
}

export function SyllabusAccordion({ block }: { block: Block }) {
  const days = block.days ?? [];
  const [expanded, setExpanded] = useState<Set<number>>(() =>
    initialExpanded(block.default_expanded, days.length),
  );

  const toggle = (i: number) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <section className="py-20 bg-white">
      <Container size="narrow">
        {(block.heading || block.intro) && (
          <div className="mb-10 text-center">
            {block.heading && (
              <h2 className="text-3xl md:text-4xl text-brand-navy mb-3">{block.heading}</h2>
            )}
            {block.intro && <p className="text-brand-muted leading-relaxed">{block.intro}</p>}
          </div>
        )}
        <div className="space-y-3">
          {days.map((day, i) => {
            const isOpen = expanded.has(i);
            return (
              <div
                key={day.id}
                className="border border-brand-stone rounded-sm overflow-hidden bg-white"
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left bg-brand-cream hover:bg-brand-stone/50 transition-colors"
                >
                  <div>
                    <div className="font-bold text-brand-navy">{day.day_label}</div>
                    {day.summary && (
                      <div className="text-sm text-brand-muted mt-1">{day.summary}</div>
                    )}
                  </div>
                  <span className={`shrink-0 transition-transform text-brand-navy ${isOpen ? "rotate-180" : ""}`}>
                    ▾
                  </span>
                </button>
                {isOpen && (
                  <ol className="px-6 py-5 space-y-5">
                    {day.segments?.map((seg) => (
                      <li key={seg.id} className="border-l-2 border-brand-gold pl-4">
                        <div className="text-sm font-bold text-brand-navy mb-1">
                          {seg.label && <span className="mr-1">{seg.label}</span>}
                          {seg.title}
                        </div>
                        {Array.isArray(seg.description) &&
                          (seg.description as { children: { text?: string }[] }[]).map((p, j) => (
                            <p key={j} className="text-sm text-brand-muted leading-relaxed mb-1">
                              {p.children?.map((c) => c.text).join("")}
                            </p>
                          ))}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
