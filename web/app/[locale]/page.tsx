// Locale homepage. The English-default homepage renders a static clone of
// landmarkworldwide.com (HTML pulled directly from the live site, processed
// into a body fragment + asset bundle in /public/lwclone/, embedded here via
// dangerouslySetInnerHTML).
//
// Phase 1: visual identity with the live site. CMS-driven bindings come in
// Phase 2 — when ready we swap hardcoded strings/URLs in body.html for
// {data.X} placeholders and switch this page to a server component that
// fetches from Strapi.
//
// Non-English locales fall back to the CMS-driven layout (PageShell + Strapi
// fetch + BlockRenderer) since the static clone is English-only.

import { notFound } from "next/navigation";
import Script from "next/script";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { PageShell } from "@/components/layout/PageShell";
import {
  getHomepage,
  getGlobalSettings,
  getFeaturedTestimonials,
  type PageBlock,
} from "@/lib/strapi";
import { isLocale, type Locale } from "@/lib/locales";

export const revalidate = 60;

export default async function LocaleHome({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;

  // Static-clone homepage. English (default) and German both have a
  // pre-processed body file produced by /tmp/lwclone/process.py:
  //   body.html    — landmarkworldwide.com cloned chrome + content
  //   body-de.html — same markup with all English strings translated
  //                  to German + regional swaps (phone, default flag)
  const STATIC_CLONE_BY_LOCALE: Partial<Record<Locale, string>> = {
    en: "body.html",
    "de-DE": "body-de.html",
  };
  const cloneFile = STATIC_CLONE_BY_LOCALE[locale];
  if (cloneFile) {
    const bodyHtml = readFileSync(
      join(process.cwd(), "public/lwclone", cloneFile),
      "utf-8",
    );
    return (
      <>
        {/* Cloned site CSS. Next.js hoists <link> into <head>. Adobe Fonts
            (Objektiv MK3) is already wired in the root layout. */}
        <link rel="stylesheet" href="/lwclone/style.min.css" />
        <link rel="stylesheet" href="/lwclone/landmarkStyles.css" />

        {/* 1. Shims for functions the cloned markup references but that
            live in Landmark's Kentico bundle.js (which we don't load).
            Raw inline <script> so it executes synchronously during HTML
            parse — BEFORE Alpine core boots. Next.js' <Script
            strategy="beforeInteractive"> only works in root layout, not
            page-level, so inline is the right tool here. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
// IMPORTANT: the cloned markup uses x-data="phoneAreaFlagSelector" (no
// parens), which means Alpine evaluates this as a SCOPE OBJECT reference —
// not a function call. So phoneAreaFlagSelector must be an object, not a
// function returning an object.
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
window.video = function() { return { init: function() {} }; };

// Hero video bootstrap. The cloned markup ships a placeholder
//   <div id="video" data-vimeo-id="876515587" ... class="video-container">
// that Landmark's stripped Kentico JS turns into a Vimeo iframe. Without
// that JS the hero is just a black box. Inject the iframe ourselves.
document.addEventListener('DOMContentLoaded', function() {
  var el = document.getElementById('video');
  if (!el || !el.dataset.vimeoId) return;
  var id = el.dataset.vimeoId;
  var params = 'background=1&autoplay=1&muted=1&loop=1&controls=0&autopause=0';
  el.innerHTML =
    '<iframe src="https://player.vimeo.com/video/' + id + '?' + params +
    '" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen ' +
    'style="position:absolute;top:50%;left:50%;width:177.78vh;height:56.25vw;min-width:100%;min-height:100%;transform:translate(-50%,-50%);border:0;pointer-events:none;"></iframe>';
  el.style.position = 'absolute';
  el.style.inset = '0';
  el.style.overflow = 'hidden';
});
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

        {/* 2. Alpine Persist plugin (provides $persist for stateful banner
            dismissal across page loads). Must load BEFORE Alpine core. */}
        <Script
          src="https://cdn.jsdelivr.net/npm/@alpinejs/persist@3.x.x/dist/cdn.min.js"
          strategy="afterInteractive"
          defer
        />

        {/* 3. Alpine.js core. Picks up the shims + the persist plugin above. */}
        <Script
          src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"
          strategy="afterInteractive"
          defer
        />

        {/* Root x-data scope mirrors what the original body had via
            loadComponents(). Provides variables the cloned content
            references throughout. */}
        <div
          id="lwclone-root"
          x-data="loadComponents()"
          x-init="window.addEventListener('resize', () => { largeViewport = window.innerWidth > 1023 })"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />
      </>
    );
  }

  // Non-English homepage → CMS-driven via existing block pipeline
  const [page, globals, featuredTestimonials] = await Promise.all([
    getHomepage(locale),
    getGlobalSettings().catch(() => null),
    getFeaturedTestimonials(locale).catch(() => []),
  ]);
  if (!page) notFound();

  const blocks =
    (page.blocks ?? []).map((b) => {
      if (
        b.__component === "blocks.testimonial-carousel" &&
        (b as { selection_mode?: string }).selection_mode === "auto-featured"
      ) {
        return { ...b, testimonials: featuredTestimonials };
      }
      return b;
    }) as PageBlock[];

  return (
    <PageShell locale={locale}>
      {blocks.map((block, i) => (
        <BlockRenderer
          key={`${block.__component}-${i}`}
          block={block}
          locale={locale}
          globals={globals}
        />
      ))}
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
      title: "Landmark Worldwide — Live A Life You Love",
      description:
        "Landmark's programs provide people with extraordinary results in their relationships, work, and quality of life. 3.5 million+ graduates across 90+ countries.",
    };
  }
  const page = await getHomepage(l as Locale);
  return {
    title: page?.seo?.meta_title ?? page?.title ?? "Landmark Worldwide",
    description: page?.seo?.meta_description,
  };
}
