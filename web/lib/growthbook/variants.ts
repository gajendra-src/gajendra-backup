// Variant copy for the hero-headline A/B test.
//
// In production, this would be configured in the GrowthBook admin
// (http://localhost:3100 in this demo) and served to the SDK as feature flag values.
// For demo predictability and offline reliability, we keep the variants here in code
// and let the SDK use a sticky cookie to pin assignments.

import type { Locale } from "@/lib/locales";

export type HeroVariant = "control" | "alternate";

export const HERO_HEADLINE_VARIANTS: Record<HeroVariant, Record<Locale, string>> = {
  control: {
    "en":    "Create the future you didn't think was possible",
    "en-GB": "Create the future you didn't think was possible",
    "de-DE": "Erschaffen Sie die Zukunft, die Sie nicht für möglich hielten",
    "pt-BR": "Crie o futuro que você não pensava ser possível",
    "ja-JP": "可能だと思わなかった未来を創り出す",
  },
  alternate: {
    "en":    "Three days that redefine what's possible",
    "en-GB": "Three days that redefine what's possible",
    "de-DE": "Drei Tage, die das Mögliche neu definieren",
    "pt-BR": "Três dias que redefinem o possível",
    "ja-JP": "可能性を再定義する3日間",
  },
};

export const VARIANT_LABELS: Record<HeroVariant, string> = {
  control:   "A — Original",
  alternate: "B — Concise",
};
