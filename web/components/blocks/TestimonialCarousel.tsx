"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { mediaUrl, type PageBlock, type TestimonialEntry } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

type Block = Extract<PageBlock, { __component: "blocks.testimonial-carousel" }>;

export function TestimonialCarousel({ block }: { block: Block; locale: Locale }) {
  // For demo: testimonials are passed through when selection_mode = manual.
  // For auto-featured, the API doesn't auto-populate; we'd run a separate query.
  // Demo fallback: if no testimonials populated, use placeholder.
  const testimonials = block.testimonials ?? [];
  return <TestimonialClient block={block} testimonials={testimonials} />;
}

function TestimonialClient({ block, testimonials }: { block: Block; testimonials: TestimonialEntry[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!block.autoplay || testimonials.length < 2) return;
    const id = setInterval(() => {
      setActive(i => (i + 1) % testimonials.length);
    }, block.autoplay_interval_ms ?? 6000);
    return () => clearInterval(id);
  }, [block.autoplay, block.autoplay_interval_ms, testimonials.length]);

  if (testimonials.length === 0) {
    return (
      <section id="testimonials" className="py-24 bg-white">
        <Container>
          {block.heading && <h2 className="text-3xl text-brand-navy mb-8 text-center">{block.heading}</h2>}
          <p className="text-center text-brand-muted">Testimonials will appear here once linked from Strapi (auto-featured mode requires a separate query).</p>
        </Container>
      </section>
    );
  }

  const t = testimonials[active];
  const portraitUrl = mediaUrl(t.portrait);

  return (
    <section id="testimonials" className="py-24 bg-white">
      <Container>
        {block.heading && (
          <div className="text-center mb-12">
            <h2 className="landmark-rule inline-block text-4xl md:text-5xl text-brand-navy">{block.heading}</h2>
          </div>
        )}

        <div key={t.id} className="max-w-4xl mx-auto demo-fade">
          <div className="text-center">
            <div className="text-7xl text-brand-gold leading-none font-serif">"</div>
            <blockquote className="font-serif text-2xl md:text-3xl text-brand-navy leading-snug -mt-6">
              {t.quote}
            </blockquote>
            <div className="mt-10 flex items-center justify-center gap-4">
              {portraitUrl && (
                <Image
                  src={portraitUrl}
                  alt={t.attribution_name}
                  width={56}
                  height={56}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-brand-cream"
                />
              )}
              <div className="text-left">
                <div className="font-semibold text-brand-navy">{t.attribution_name}</div>
                <div className="text-sm text-brand-muted">
                  {t.attribution_title}
                  {t.attribution_location && ` · ${t.attribution_location}`}
                </div>
              </div>
            </div>
          </div>
        </div>

        {testimonials.length > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all ${i === active ? "w-8 bg-brand-navy" : "w-1.5 bg-brand-stone hover:bg-brand-muted"}`}
                aria-label={`Show testimonial ${i + 1}`}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
