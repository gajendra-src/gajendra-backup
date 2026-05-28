import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { isLocale, type Locale } from "@/lib/locales";
import { getSiteNavigation } from "@/lib/strapi";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) {
    notFound();
  }
  const locale = localeParam as Locale;

  const nav = await getSiteNavigation(locale).catch(() => null);

  return (
    <>
      <Header locale={locale} nav={nav} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} nav={nav} />
    </>
  );
}

export async function generateStaticParams() {
  return [
    { locale: "en" },
    { locale: "en-GB" },
    { locale: "de-DE" },
    { locale: "pt-BR" },
    { locale: "ja-JP" },
  ];
}
