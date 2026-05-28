import Link from "next/link";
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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-brand-stone">
      <Container>
        <div className="flex items-center justify-between h-20">
          <Link href={`/${locale}`} className="flex items-center gap-2 group">
            <span className="font-serif text-2xl font-semibold text-brand-navy tracking-tight">
              LANDMARK
            </span>
            <span className="w-1.5 h-1.5 bg-brand-gold mt-1"></span>
            <span className="hidden sm:inline font-serif text-xs uppercase tracking-[0.18em] text-brand-navy ml-1">
              Worldwide
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {nav?.header_links?.map((link, i) => (
              <a
                key={i}
                href={resolveHref(link, locale)}
                className="text-sm font-medium text-brand-navy hover:text-brand-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher currentLocale={locale} />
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
          </div>
        </div>
      </Container>
    </header>
  );
}

function resolveHref(link: { kind: string; external_url?: string; anchor_id?: string }, locale: string): string {
  if (link.kind === "external" && link.external_url) return link.external_url;
  if (link.kind === "anchor" && link.anchor_id) return `#${link.anchor_id}`;
  return `/${locale}`;
}
