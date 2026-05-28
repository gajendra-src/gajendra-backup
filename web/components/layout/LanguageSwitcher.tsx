"use client";

import { LOCALES, type Locale } from "@/lib/locales";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition, useRef, useEffect } from "react";

export function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const switchTo = (locale: Locale) => {
    // Strip the leading /{currentLocale} segment, then prepend /{locale}
    const stripped = pathname.replace(new RegExp(`^/${currentLocale}`), "");
    const newPath = `/${locale}${stripped || ""}`;
    document.cookie = `LANDMARK_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    startTransition(() => {
      router.push(newPath);
      router.refresh();
    });
    setOpen(false);
  };

  const current = LOCALES.find(l => l.code === currentLocale) ?? LOCALES[0];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-brand-navy hover:text-brand-gold transition-colors rounded-md"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="text-base">{current.flag}</span>
        <span className="hidden sm:inline">{current.regionLabel}</span>
        <svg className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-2 w-64 max-h-96 overflow-auto bg-white rounded-lg shadow-2xl border border-brand-stone z-50 demo-fade"
        >
          {LOCALES.map(l => (
            <li key={l.code}>
              <button
                type="button"
                onClick={() => switchTo(l.code as Locale)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm hover:bg-brand-cream transition-colors ${
                  l.code === currentLocale ? "bg-brand-cream font-semibold" : ""
                }`}
              >
                <span className="text-xl">{l.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-brand-navy">{l.name}</div>
                  <div className="text-xs text-brand-muted">{l.regionLabel}</div>
                </div>
                {l.code === currentLocale && (
                  <span className="text-brand-gold text-xs">●</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
