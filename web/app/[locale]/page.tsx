import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { getHomepage, getGlobalSettings, getFeaturedTestimonials } from "@/lib/strapi";
import { isLocale, type Locale } from "@/lib/locales";

export const revalidate = 60;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;

  const [page, globals, featuredTestimonials] = await Promise.all([
    getHomepage(locale),
    getGlobalSettings(),
    getFeaturedTestimonials(locale),
  ]);

  if (!page) {
    return (
      <div className="py-32 text-center">
        <h1>No homepage configured for locale {locale}</h1>
      </div>
    );
  }

  // Inject featured testimonials into auto-featured carousel blocks
  // (Strapi populate doesn't auto-resolve "auto-featured" — that's our app logic.)
  const blocks = page.blocks?.map(b => {
    if (b.__component === "blocks.testimonial-carousel" && b.selection_mode === "auto-featured") {
      return { ...b, testimonials: featuredTestimonials };
    }
    return b;
  }) ?? [];

  return (
    <div>
      {blocks.map((block, i) => (
        <BlockRenderer key={`${block.__component}-${i}`} block={block} locale={locale} globals={globals} />
      ))}
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  if (!isLocale(l)) return {};
  const page = await getHomepage(l as Locale);
  return {
    title: page?.seo?.meta_title ?? page?.title ?? "Landmark Worldwide",
    description: page?.seo?.meta_description,
  };
}
