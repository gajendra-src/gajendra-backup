// Locale config for the Landmark demo frontend.
// Mirrors the locales seeded in cms/src/bootstrap/locales.ts.

export const LOCALES = [
  { code: "en",    name: "English",          regionLabel: "United States", flag: "🇺🇸", dir: "ltr" },
  { code: "en-GB", name: "English",          regionLabel: "United Kingdom", flag: "🇬🇧", dir: "ltr" },
  { code: "de-DE", name: "Deutsch",          regionLabel: "Deutschland",    flag: "🇩🇪", dir: "ltr" },
  { code: "pt-BR", name: "Português",        regionLabel: "Brasil",         flag: "🇧🇷", dir: "ltr" },
  { code: "ja-JP", name: "日本語",            regionLabel: "日本",            flag: "🇯🇵", dir: "ltr" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_CODES: Locale[] = LOCALES.map(l => l.code as Locale);

export function isLocale(value: string): value is Locale {
  return (LOCALE_CODES as string[]).includes(value);
}

export function localeMeta(code: Locale) {
  return LOCALES.find(l => l.code === code) ?? LOCALES[0];
}

// Best-effort accept-language → locale matcher.
// Picks the highest-priority Accept-Language entry that matches a supported locale.
export function pickLocaleFromAcceptLanguage(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;

  const candidates = header
    .split(",")
    .map(part => {
      const [tag, qPart] = part.trim().split(";");
      const q = qPart ? parseFloat(qPart.split("=")[1] ?? "1") : 1.0;
      return { tag: tag.trim(), q: Number.isFinite(q) ? q : 1.0 };
    })
    .filter(c => c.tag)
    .sort((a, b) => b.q - a.q);

  for (const c of candidates) {
    // Exact match
    if (isLocale(c.tag)) return c.tag;
    // Language-only match (e.g., "de" → "de-DE")
    const lang = c.tag.split("-")[0].toLowerCase();
    const found = LOCALE_CODES.find(code => code.toLowerCase().startsWith(lang + "-"));
    if (found) return found;
  }

  return DEFAULT_LOCALE;
}
