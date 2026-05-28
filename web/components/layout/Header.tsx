import Link from "next/link";
import Image from "next/image";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/lib/locales";
import type { SiteNavigationEntry } from "@/lib/strapi";

export function Header({
  locale,
  nav,
}: {
  locale: Locale;
  nav: SiteNavigationEntry | null;
}) {
  return (
    <header className="sticky top-0 z-40">
      {/* Tier 1: dark utility bar — country selector + sign in */}
      <div className="bg-brand-navy text-white">
        <Container size="wide">
          <div className="flex items-center justify-end gap-6 h-10 text-xs">
            <LanguageSwitcher currentLocale={locale} />
            <span className="text-white/30">|</span>
            <a href="#about" className="flex items-center gap-1 text-white hover:text-brand-gold transition-colors font-medium">
              About Us
              <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="bg-brand-gold text-white px-5 py-1.5 font-bold uppercase tracking-wide hover:bg-brand-gold-dark transition-colors -mr-4">
              Sign In
            </a>
          </div>
        </Container>
      </div>

      {/* Tier 2: white main header — logo + main nav + primary CTA */}
      <div className="bg-white border-b border-brand-stone/60">
        <Container size="wide">
          <div className="flex items-center justify-between h-16">
            <Link href={`/${locale}`} className="flex items-center" aria-label="Landmark Worldwide — Home">
              <Image
                src="/landmark-logo.svg"
                alt="Landmark Worldwide"
                width={169}
                height={25}
                priority
                className="h-7 w-auto"
              />
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              {nav?.header_links?.map((link, i) => (
                <a
                  key={i}
                  href={resolveHref(link, locale)}
                  className="text-sm font-semibold text-brand-navy hover:text-brand-gold transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {nav?.header_cta && (
                <Button
                  href={resolveHref(nav.header_cta.link, locale)}
                  variant="primary"
                  size="sm"
                  external={nav.header_cta.link.kind === "external"}
                  className="hidden sm:inline-flex"
                >
                  {nav.header_cta.link.label}
                </Button>
              )}
              <button aria-label="Search" className="text-brand-navy hover:text-brand-gold transition-colors p-1.5 border border-brand-stone rounded-full">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.45 4.39l3.58 3.58a.75.75 0 11-1.06 1.06l-3.58-3.58A7 7 0 012 9z" clipRule="evenodd" /></svg>
              </button>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}

function resolveHref(link: { kind: string; external_url?: string; anchor_id?: string }, locale: string): string {
  if (link.kind === "external" && link.external_url) return link.external_url;
  if (link.kind === "anchor" && link.anchor_id) return `#${link.anchor_id}`;
  return `/${locale}`;
}
