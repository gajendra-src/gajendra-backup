"use client";

import { useFeatureValue, useGrowthBook } from "@growthbook/growthbook-react";
import type { Locale } from "@/lib/locales";
import { HERO_HEADLINE_VARIANTS, VARIANT_LABELS, type HeroVariant } from "./variants";

const FEATURE_KEY = "hero_headline_variant";

export function GrowthBookHeroHeadline({
  defaultHeadline,
  experimentKey,
  locale,
}: {
  defaultHeadline: string;
  experimentKey?: string;
  locale: Locale;
}) {
  const value = useFeatureValue<string>(FEATURE_KEY, "control");
  const variant: HeroVariant = value === "alternate" ? "alternate" : "control";

  const sharedHeadlineStyle = {
    color: "#ffffff",
    textShadow: "0 2px 16px rgba(0,0,0,0.7), 0 1px 2px rgba(0,0,0,0.6)",
  } as const;

  // Control = whatever editors published in the CMS (defaultHeadline). Alternate = the experiment copy.
  const headline =
    variant === "alternate"
      ? HERO_HEADLINE_VARIANTS.alternate?.[locale] ?? defaultHeadline
      : defaultHeadline;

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

  return (
    <>
      <h1
        key={variant}
        style={sharedHeadlineStyle}
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight demo-fade"
      >
        {headline}
      </h1>

      <VariantSwitcher current={variant} experimentKey={experimentKey} />
    </>
  );
}

function VariantSwitcher({
  current,
  experimentKey,
}: {
  current: HeroVariant;
  experimentKey: string;
}) {
  const gb = useGrowthBook();

  const force = (v: HeroVariant) => {
    if (!gb) return;
    gb.setForcedFeatures(new Map([[FEATURE_KEY, v]]));
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white text-brand-ink shadow-2xl rounded-lg p-4 border border-brand-stone max-w-xs">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold">GrowthBook live</span>
        <span className="text-xs text-brand-muted truncate font-mono">{experimentKey}</span>
      </div>
      <div className="text-xs text-brand-muted mb-3">
        Flag value comes from GrowthBook. Buttons below override locally; flip the experiment in the admin to
        change the assignment for everyone.
      </div>
      <div className="flex gap-2">
        {(["control", "alternate"] as HeroVariant[]).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => force(v)}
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
