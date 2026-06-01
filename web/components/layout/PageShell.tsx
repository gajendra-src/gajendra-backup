// Wraps non-static-clone pages with our Header / ScheduleStrip / Footer.
// The static-clone homepage (app/[locale]/page.tsx) renders its own header
// and footer from the cloned landmarkworldwide.com markup, so it does NOT
// use this shell. Every other page (catch-all, program detail, etc.) uses
// PageShell to get the consistent chrome.

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScheduleStrip } from "@/components/layout/ScheduleStrip";
import { getSiteNavigation } from "@/lib/strapi";
import type { Locale } from "@/lib/locales";

export async function PageShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const nav = await getSiteNavigation(locale).catch(() => null);
  const prefix = locale === "en" ? "" : `/${urlPrefix(locale)}`;

  return (
    <>
      <Header locale={locale} nav={nav} />
      <ScheduleStrip href={`${prefix}/ec/schedules`} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} nav={nav} />
    </>
  );
}

function urlPrefix(locale: Locale): string {
  if (locale === "de-DE") return "de";
  if (locale === "en-GB") return "en-gb";
  if (locale === "pt-BR") return "pt-br";
  if (locale === "ja-JP") return "ja";
  return "";
}
