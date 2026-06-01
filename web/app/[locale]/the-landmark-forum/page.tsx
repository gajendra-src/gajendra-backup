// /the-landmark-forum — static clone of landmarkworldwide.com/the-landmark-forum
// for the English locale; falls through to the catch-all route's Program lookup
// for non-English locales.
//
// More specific than app/[locale]/[...slug]/page.tsx, so Next.js routes
// /{locale}/the-landmark-forum here.

import { notFound } from "next/navigation";
import Image from "next/image";
import Script from "next/script";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { Container } from "@/components/ui/Container";
import { PageShell } from "@/components/layout/PageShell";
import { getProgram, getGlobalSettings, mediaUrl } from "@/lib/strapi";
import { isLocale, type Locale } from "@/lib/locales";

export const revalidate = 60;

export default async function TheLandmarkForumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;

  // Static-clone of the Forum page per-locale. Same body markup with
  // English strings translated to the target language + regional swaps.
  const STATIC_CLONE_BY_LOCALE: Partial<Record<Locale, string>> = {
    en: "body-forum.html",
    "de-DE": "body-forum-de.html",
  };
  const cloneFile = STATIC_CLONE_BY_LOCALE[locale];
  if (cloneFile) {
    const bodyHtml = readFileSync(
      join(process.cwd(), "public/lwclone", cloneFile),
      "utf-8",
    );
    return (
      <>
        {/* Cloned site CSS (shared with homepage) */}
        <link rel="stylesheet" href="/lwclone/style.min.css" />
        <link rel="stylesheet" href="/lwclone/landmarkStyles.css" />

        {/* Same Alpine shims as the homepage — the Forum page uses the same
            phoneAreaFlagSelector / video() / loadComponents pattern. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
window.phoneAreaFlagSelector = {
  options: {
    US: { name: 'United States',   value: '+1',   flag: '🇺🇸' },
    GB: { name: 'United Kingdom',  value: '+44',  flag: '🇬🇧' },
    DE: { name: 'Germany',         value: '+49',  flag: '🇩🇪' },
    FR: { name: 'France',          value: '+33',  flag: '🇫🇷' },
    CA: { name: 'Canada',          value: '+1',   flag: '🇨🇦' },
    AU: { name: 'Australia',       value: '+61',  flag: '🇦🇺' },
    BR: { name: 'Brazil',          value: '+55',  flag: '🇧🇷' },
    IN: { name: 'India',           value: '+91',  flag: '🇮🇳' },
    JP: { name: 'Japan',           value: '+81',  flag: '🇯🇵' },
    KR: { name: 'South Korea',     value: '+82',  flag: '🇰🇷' },
    MX: { name: 'Mexico',          value: '+52',  flag: '🇲🇽' },
    IT: { name: 'Italy',           value: '+39',  flag: '🇮🇹' },
    NL: { name: 'Netherlands',     value: '+31',  flag: '🇳🇱' },
    ZA: { name: 'South Africa',    value: '+27',  flag: '🇿🇦' },
    SE: { name: 'Sweden',          value: '+46',  flag: '🇸🇪' },
    DK: { name: 'Denmark',         value: '+45',  flag: '🇩🇰' },
    NZ: { name: 'New Zealand',     value: '+64',  flag: '🇳🇿' },
    SG: { name: 'Singapore',       value: '+65',  flag: '🇸🇬' },
    HK: { name: 'Hong Kong',       value: '+852', flag: '🇭🇰' },
    TH: { name: 'Thailand',        value: '+66',  flag: '🇹🇭' },
    TR: { name: 'Turkey',          value: '+90',  flag: '🇹🇷' },
    KE: { name: 'Kenya',           value: '+254', flag: '🇰🇪' },
    CO: { name: 'Colombia',        value: '+57',  flag: '🇨🇴' }
  },
  selectedKey: 'US',
  optionsOpen: false,
  dropdownDirection: 'bottom',
  conditionalMaxHeight: 300,
  toggleOptions: function() { this.optionsOpen = !this.optionsOpen; },
  closeOptions: function() { this.optionsOpen = false; },
  selectCountry: function(key) { this.selectedKey = key; this.optionsOpen = false; }
};
window.dropdownDirection = 'bottom';
// Real video() Alpine component for the Forum page. The clone's markup has
// a poster + play button that calls loadVideo(id) + videoPlayerContainer.showModal().
// loadVideo must inject a Vimeo iframe; stop() must clear it on close.
window.video = function() {
  return {
    init: function() {},
    loadVideo: function(id) {
      var holder = document.getElementById('videoPlayer');
      if (!holder) return;
      holder.innerHTML =
        '<iframe src="https://player.vimeo.com/video/' + id +
        '&autoplay=1" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen ' +
        'style="width:100%;aspect-ratio:16/9;display:block;"></iframe>';
    },
    stop: function() {
      var holder = document.getElementById('videoPlayer');
      if (holder) holder.innerHTML = '';
    }
  };
};
window.init = function() {};
window.conditionalMaxHeight = function() { return 'none'; };
window.renderedLoginPanel = function() {};
window.setBannersAndHeaderHeight = function() {};
window.loadComponents = function() {
  return {
    largeViewport: typeof window !== 'undefined' ? window.innerWidth > 1023 : true,
    open: false, optionsOpen: false, isOpen: false,
    isLanguageOpen: false, loaded: false, openBanner: false
  };
};
window.companyContactFormContainer = { close: function() {}, showModal: function() {} };
            `,
          }}
        />

        <Script
          src="https://cdn.jsdelivr.net/npm/@alpinejs/persist@3.x.x/dist/cdn.min.js"
          strategy="afterInteractive"
          defer
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"
          strategy="afterInteractive"
          defer
        />

        <div
          id="lwclone-root"
          x-data="loadComponents()"
          x-init="window.addEventListener('resize', () => { largeViewport = window.innerWidth > 1023 })"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />
      </>
    );
  }

  // Non-English → CMS-driven Program detail via PageShell
  const [prog, globals] = await Promise.all([
    getProgram("the-landmark-forum", locale),
    getGlobalSettings().catch(() => null),
  ]);
  if (!prog) notFound();
  void globals; // available if we extend the render later

  const heroImg = mediaUrl(prog.hero_image_override) ?? mediaUrl(prog.hero_image);
  const descBlocks = (prog.description as { children: { text?: string }[] }[]) ?? [];

  return (
    <PageShell locale={locale}>
      <section className="relative overflow-hidden bg-brand-navy min-h-[420px] flex items-center">
        {heroImg && (
          <Image src={heroImg} alt={prog.title} fill priority sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 to-black/70" />
        <Container size="wide">
          <div className="relative z-10 py-20 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-4">
              {prog.category}
            </p>
            <h1 className="text-4xl md:text-6xl text-white mb-6">{prog.title}</h1>
            {prog.summary && (
              <p className="text-lg text-white/90 leading-relaxed">{prog.summary}</p>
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
            {prog.duration_text && (
              <p className="mt-8 text-sm text-brand-muted">
                <span className="font-bold text-brand-navy">Format:</span> {prog.duration_text}
              </p>
            )}
          </Container>
        </section>
      )}
    </PageShell>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: l } = await params;
  if (!isLocale(l)) return {};
  if (l === "en") {
    return {
      title: "The Landmark Forum — Redefine What's Possible",
      description:
        "The Landmark Forum is a powerful, accelerated learning experience. Three days that produce a profound transformation in the quality of your life.",
    };
  }
  return { title: "The Landmark Forum — Landmark Worldwide" };
}
