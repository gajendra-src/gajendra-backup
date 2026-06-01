// Locale-level layout. Provides:
//   - i18n locale validation (404 for unknown locales)
//   - CmpProvider (consent state context)
//   - ConsentLoader (renders cookie banner / consent CMP)
//   - GrowthBookClient (A/B testing)
//
// IMPORTANT: this layout does NOT mount Header/ScheduleStrip/Footer.
// The static-clone homepage at app/[locale]/page.tsx has its own
// header/footer markup (cloned from landmarkworldwide.com) and would
// double-render if the layout mounted ours too.
// All non-static pages wrap their content with <PageShell> from
// "@/components/layout/PageShell" to get the consistent chrome.

import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/locales";
import { GrowthBookClient } from "@/lib/growthbook/GrowthBookClient";
import { CmpProvider } from "@/components/consent/CmpProvider";
import { ConsentLoader } from "@/components/consent/ConsentLoader";
import { getConsentVendorConfig } from "@/lib/consent";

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
  // locale is used by child pages via params; not consumed here directly.
  void (localeParam as Locale);

  const consentConfig = await getConsentVendorConfig().catch(() => ({ vendor: "none" as const }));

  return (
    <CmpProvider>
      <ConsentLoader config={consentConfig} />
      <GrowthBookClient
        apiHost={process.env.GROWTHBOOK_API_HOST ?? process.env.NEXT_PUBLIC_GROWTHBOOK_API_HOST ?? ""}
        clientKey={process.env.GROWTHBOOK_CLIENT_KEY ?? process.env.NEXT_PUBLIC_GROWTHBOOK_CLIENT_KEY ?? ""}
      >
        {children}
      </GrowthBookClient>
    </CmpProvider>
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
