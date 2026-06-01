import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CoachGrid } from "@/components/blocks/CoachGrid";
import { PageShell } from "@/components/layout/PageShell";
import { getProgram, getGlobalSettings, mediaUrl } from "@/lib/strapi";
import { isLocale, type Locale } from "@/lib/locales";

export const revalidate = 60;

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;

  const [prog, globals] = await Promise.all([
    getProgram(slug, locale),
    getGlobalSettings(),
  ]);
  if (!prog) notFound();

  const hero = mediaUrl(prog.hero_image_override) ?? mediaUrl(prog.hero_image);
  const description = (prog.description as { children: { text?: string }[] }[]) ?? [];

  return (
    <PageShell locale={locale}>
      {/* Hero */}
      <section className="relative bg-brand-navy text-white overflow-hidden">
        {hero && (
          <Image src={hero} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/30 to-brand-navy/95" />
        <Container>
          <div className="relative py-24 md:py-32 max-w-4xl">
            <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-brand-gold mb-4 block">
              {prog.category}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
              {prog.title}
            </h1>
            {prog.summary && (
              <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-3xl">{prog.summary}</p>
            )}
            {prog.duration_text && (
              <p className="mt-8 inline-block px-4 py-2 bg-white/10 backdrop-blur rounded text-sm">
                {prog.duration_text}
              </p>
            )}
          </div>
        </Container>
      </section>

      {/* Description + Outcomes */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="prose prose-lg text-brand-ink max-w-none">
                {description.map((p, i) => (
                  <p key={i} className="leading-relaxed mb-6">
                    {p.children?.map(c => c.text).join("")}
                  </p>
                ))}
              </div>
              {prog.outcomes && prog.outcomes.length > 0 && (
                <div className="mt-12">
                  <h2 className="landmark-rule text-2xl text-brand-navy mb-6">What you leave with</h2>
                  <ul className="space-y-4">
                    {prog.outcomes.map(o => (
                      <li key={o.id} className="flex gap-4 items-start">
                        <span className="text-brand-gold mt-1.5">✦</span>
                        <span className="text-lg text-brand-ink">{o.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Aside */}
            <aside className="lg:col-span-1">
              <div className="bg-brand-cream p-8 rounded-lg sticky top-24">
                <h3 className="text-xl text-brand-navy mb-4">Get started</h3>
                <p className="text-sm text-brand-muted mb-6">
                  Schedule a free introduction or request more information.
                </p>
                <Button href="#" external variant="primary" size="lg" className="w-full mb-3">
                  Schedule & Register
                </Button>
                <Button href="#" external variant="secondary" size="md" className="w-full">
                  Free Introduction
                </Button>
                {prog.pricing && (
                  <div className="mt-6 pt-6 border-t border-brand-stone">
                    <div className="text-xs uppercase tracking-wider text-brand-muted">From</div>
                    <div className="text-3xl font-serif text-brand-navy mt-1">
                      {prog.pricing.currency} {prog.pricing.amount.toLocaleString()}
                    </div>
                    {prog.pricing.fine_print && (
                      <div className="text-xs text-brand-muted mt-2">{prog.pricing.fine_print}</div>
                    )}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Coaches (if any) */}
      {prog.coaches && prog.coaches.length > 0 && (
        <CoachGrid
          block={{
            __component: "blocks.coach-grid",
            id: 0,
            heading: "Meet your coaches",
            coaches: prog.coaches,
            max_items: 12,
          } as never}
        />
      )}

      {/* Additional blocks if any */}
      {/* additional_blocks would render here via BlockRenderer when populated */}
    </PageShell>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: l, slug } = await params;
  if (!isLocale(l)) return {};
  const prog = await getProgram(slug, l as Locale);
  return {
    title: prog ? `${prog.title} — Landmark Worldwide` : "Program — Landmark Worldwide",
    description: prog?.summary,
  };
}
