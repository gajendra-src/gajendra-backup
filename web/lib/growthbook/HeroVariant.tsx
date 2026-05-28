"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/locales";
import { HERO_HEADLINE_VARIANTS, VARIANT_LABELS, type HeroVariant } from "./variants";

const COOKIE_NAME = "LANDMARK_AB_HERO";

function readCookie(): HeroVariant {
  if (typeof document === "undefined") return "control";
  const match = document.cookie.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
  const value = match?.[1];
  return value === "alternate" ? "alternate" : "control";
}

function writeCookie(v: HeroVariant) {
  document.cookie = `${COOKIE_NAME}=${v}; path=/; max-age=31536000; SameSite=Lax`;
}

export function GrowthBookHeroHeadline({
  defaultHeadline,
  experimentKey,
  locale,
}: {
  defaultHeadline: string;
  experimentKey?: string;
  locale: Locale;
}) {
  const [variant, setVariant] = useState<HeroVariant>("control");
  const [mounted, setMounted] = useState(false);

  // Hydrate variant from cookie on mount (avoids SSR/CSR mismatch flicker)
  useEffect(() => {
    setVariant(readCookie());
    setMounted(true);
  }, []);

  const sharedHeadlineStyle = {
    color: '#ffffff',
    textShadow: '0 2px 16px rgba(0,0,0,0.7), 0 1px 2px rgba(0,0,0,0.6)',
  } as const;

  if (!experimentKey) {
    return (
      <h1
        style={sharedHeadlineStyle}
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight"
      >
        {defaultHeadline}
      </h1>
    );
  }

  const headline = mounted
    ? HERO_HEADLINE_VARIANTS[variant][locale] ?? defaultHeadline
    : defaultHeadline;

  return (
    <>
      <h1
        key={variant}
        style={sharedHeadlineStyle}
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight demo-fade"
      >
        {headline}
      </h1>

      {mounted && (
        <VariantSwitcher
          current={variant}
          experimentKey={experimentKey}
          onChange={v => {
            writeCookie(v);
            setVariant(v);
          }}
        />
      )}
    </>
  );
}

function VariantSwitcher({
  current,
  experimentKey,
  onChange,
}: {
  current: HeroVariant;
  experimentKey: string;
  onChange: (v: HeroVariant) => void;
}) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white text-brand-ink shadow-2xl rounded-lg p-4 border border-brand-stone max-w-xs">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold">A/B Live</span>
        <span className="text-xs text-brand-muted truncate font-mono">{experimentKey}</span>
      </div>
      <div className="text-xs text-brand-muted mb-3">
        GrowthBook experiment — flip variant to see the hero re-render instantly.
      </div>
      <div className="flex gap-2">
        {(["control", "alternate"] as HeroVariant[]).map(v => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`flex-1 px-3 py-2 text-xs rounded font-medium transition-colors ${
              current === v
                ? "bg-brand-navy text-white"
                : "bg-brand-cream text-brand-navy hover:bg-brand-stone"
            }`}
          >
            {VARIANT_LABELS[v]}
          </button>
        ))}
      </div>
    </div>
  );
}
