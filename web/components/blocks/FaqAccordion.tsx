"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.faq-accordion" }>;

export function FaqAccordion({ block }: { block: Block }) {
  const [open, setOpen] = useState<number | null>(0);
  const items = block.items ?? [];

  return (
    <section className="py-20 bg-white">
      <Container size="narrow">
        {block.heading && <h2 className="text-3xl text-brand-navy mb-8 text-center">{block.heading}</h2>}
        <div className="space-y-3">
          {items.map((it, i) => (
            <div key={it.id} className="border border-brand-stone rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left bg-brand-cream hover:bg-brand-stone transition-colors"
              >
                <span className="font-semibold text-brand-navy">{it.question}</span>
                <span className={`transition-transform ${open === i ? "rotate-180" : ""}`}>▾</span>
              </button>
              {open === i && (
                <div className="px-6 py-4 text-brand-muted">
                  {((it.answer as { children: { text?: string }[] }[])?.map((p, j) => (
                    <p key={j}>{p.children?.map(c => c.text).join("")}</p>
                  )))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
