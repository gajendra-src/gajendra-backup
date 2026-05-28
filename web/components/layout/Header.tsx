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
    <header className="sticky top-0 z-40 bg-brand-navy">
      <Container size="wide">
        <div className="flex items-center justify-between h-20">
          <Link href={`/${locale}`} className="flex items-center" aria-label="Landmark Worldwide — Home">
            <Image
              src="/landmark-logo.svg"
              alt="Landmark Worldwide"
              width={169}
              height={25}
              priority
              className="h-6 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {nav?.header_links?.map((link, i) => (
              <a
                key={i}
                href={resolveHref(link, locale)}
                className="text-sm font-medium text-white/90 hover:text-brand-gold transition-colors uppercase tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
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
