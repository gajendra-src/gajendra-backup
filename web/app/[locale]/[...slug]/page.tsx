// Catch-all route — handles every locale-prefixed URL that doesn't have a
// dedicated app/[locale]/X/page.tsx. Looks up the slug in Strapi as
// either a Page or a Program and renders whichever matches.
//
// Examples:
//   /the-landmark-forum     → Program lookup (slug 'the-landmark-forum') → render hero + blocks
//   /advanced-programs      → Page lookup (slug '/advanced-programs')    → render blocks
//   /about-us/newsroom      → Page lookup (slug '/about-us/newsroom')    → render blocks

import { notFound } from "next/navigation";
import Image from "next/image";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

import { Container } from "@/components/ui/Container";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { PageShell } from "@/components/layout/PageShell";
import { ClonedPage } from "@/components/clone/ClonedPage";
import {
  getPageBySlug,
  getProgram,
  getGlobalSettings,
  mediaUrl,
  type PageBlock,
} from "@/lib/strapi";
import { isLocale, type Locale } from "@/lib/locales";

export const revalidate = 60;

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;

  const joinedPath = "/" + slug.join("/");
  const lastSegment = slug[slug.length - 1];

  // Strapi-first lookup. If the page exists in CMS, render via blocks —
  // that's the canonical path now that we're migrating off static clones.
  const page = await getPageBySlug(joinedPath, locale).catch(() => null);

  // Static-clone fallback (English only). Until every cloned URL has a
  // corresponding Strapi Page entry, fall through to the downloaded body
  // fragment so users don't see 404s mid-migration. Removed once all 27
  // URLs are in Strapi.
  if (!page && locale === "en") {
    const cloneSlug = slug.join("__");
    const clonePath = join(process.cwd(), "public/lwclone/pages", `${cloneSlug}.html`);
    if (existsSync(clonePath)) {
      const bodyHtml = readFileSync(clonePath, "utf-8");
      return <ClonedPage bodyHtml={bodyHtml} />;
    }
  }

  // If no Page, try Program by the last slug segment
  // (Programs use bare slugs like 'the-landmark-forum')
  const prog = page ? null : await getProgram(lastSegment, locale).catch(() => null);

  if (!page && !prog) notFound();

  const globals = await getGlobalSettings().catch(() => null);

  // Render Page
  if (page) {
    const blocks = (page.blocks ?? []) as PageBlock[];
    return (
      <PageShell locale={locale}>
        {blocks.map((block, i) => (
          <BlockRenderer key={i} block={block} locale={locale} globals={globals} />
        ))}
      </PageShell>
    );
  }

  // Render Program (minimal detail page — full template at /programs/[slug])
  const heroImg = mediaUrl(prog!.hero_image_override) ?? mediaUrl(prog!.hero_image);
  const descBlocks = (prog!.description as { children: { text?: string }[] }[]) ?? [];
  const additionalBlocks = ((prog as unknown as { additional_blocks?: PageBlock[] }).additional_blocks ?? []) as PageBlock[];

  return (
    <PageShell locale={locale}>
      <section className="relative overflow-hidden bg-brand-navy min-h-[420px] flex items-center">
        {heroImg && (
          <Image
            src={heroImg}
            alt={prog!.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 to-black/70" />
        <Container size="wide">
          <div className="relative z-10 py-20 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-4">
              {prog!.category}
            </p>
            <h1 className="text-4xl md:text-6xl text-white mb-6">{prog!.title}</h1>
            {prog!.summary && (
              <p className="text-lg text-white/90 leading-relaxed">{prog!.summary}</p>
            )}
          </div>
        </Container>
      </section>

      {descBlocks.length > 0 && (
        <section className="py-16 bg-white">
          <Container size="narrow">
            <div className="prose prose-lg max-w-none">
              {descBlocks.map((p, i) => (
                <p key={i} className="text-brand-ink leading-relaxed">
                  {p.children?.map((c) => c.text).join("")}
                </p>
              ))}
            </div>
            {prog!.duration_text && (
              <p className="mt-8 text-sm text-brand-muted">
                <span className="font-bold text-brand-navy">Format:</span> {prog!.duration_text}
              </p>
            )}
          </Container>
        </section>
      )}

      {additionalBlocks.map((block, i) => (
        <BlockRenderer key={i} block={block} locale={locale} globals={globals} />
      ))}
    </PageShell>
  );
}
