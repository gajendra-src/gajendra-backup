import Link from "next/link";
import Image from "next/image";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/lib/locales";
import type { SiteNavigationEntry } from "@/lib/strapi";

// Hardcoded primary nav matching landmarkworldwide.com.
const DEFAULT_NAV_LINKS: { label: string; href: string }[] = [
  { label: "The Landmark Forum", href: "/the-landmark-forum" },
  { label: "Advanced Programs",  href: "/advanced-programs" },
  { label: "Subscription",       href: "/subscription" },
];

// About Us dropdown — appears in BOTH the top utility bar and the main nav
// (as the 4th item).
const ABOUT_ITEMS: { label: string; href: string }[] = [
  { label: "What People Say",      href: "/about-us/what-people-say" },
  { label: "Our Leaders",          href: "/about-us/meet-our-faculty" },
  { label: "Company Overview",     href: "/about-us/company-overview" },
  { label: "Corporate Consulting", href: "/about-us/corporate-consulting" },
  { label: "Newsroom",             href: "/about-us/newsroom" },
  { label: "Independent Research", href: "/about-us/independent-research" },
  { label: "Resources",            href: "/about-us/resources" },
];

export function Header({
  locale,
  nav,
}: {
  locale: Locale;
  nav: SiteNavigationEntry | null;
}) {
  const prefix = locale === "en" ? "" : `/${shortPrefix(locale)}`;

  const navLinks =
    nav?.header_links && nav.header_links.length > 0
      ? nav.header_links.map((l) => ({ label: l.label, href: resolveHref(l, locale) }))
      : DEFAULT_NAV_LINKS.map((l) => ({ label: l.label, href: `${prefix}${l.href}` }));

  const aboutItems = ABOUT_ITEMS.map((i) => ({ label: i.label, href: `${prefix}${i.href}` }));

  return (
    <header className="sticky top-0 z-40">
      {/* Tier 1: dark utility bar */}
      <div className="bg-brand-navy text-white">
        <Container size="wide">
          <div className="flex items-stretch justify-end gap-6 h-10 text-xs">
            <div className="flex items-center">
              <LanguageSwitcher currentLocale={locale} />
            </div>
            <span className="self-center text-white/30">|</span>

            {/* About Us — hover dropdown */}
            <AboutDropdown items={aboutItems} dark />

            {/* SIGN IN — full-height flush green block, square corners */}
            <a
              href="#"
              className="bg-brand-gold hover:bg-brand-gold-dark transition-colors text-white px-6 font-bold uppercase tracking-wide flex items-center self-stretch -mr-4"
            >
              Sign In
            </a>
          </div>
        </Container>
      </div>

      {/* Tier 2: white main header — logo + nav (with About Us as 4th) + search + CTA */}
      <div className="bg-white border-b border-brand-stone/60">
        <Container size="wide">
          <div className="flex items-center justify-between gap-6" style={{ height: "111px" }}>
            <Link
              href={`/${locale === "en" ? "" : shortPrefix(locale)}`}
              className="flex items-center shrink-0"
              aria-label="Landmark Worldwide — Home"
            >
              {/* Logo +20% (was h-9 ≈ 36px → h-11 ≈ 44px) */}
              <Image
                src="/landmark-logo.svg"
                alt="Landmark Worldwide"
                width={264}
                height={38}
                priority
                className="h-11 w-auto"
              />
            </Link>

            <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="text-base font-semibold text-brand-navy hover:text-brand-gold transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
              {/* About Us — 4th nav item with hover dropdown */}
              <AboutDropdown items={aboutItems} />
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              {/* Pill search: input flex-1, search icon as standalone button on the RIGHT edge */}
              <form
                role="search"
                action="/search"
                method="get"
                className="hidden lg:flex items-stretch bg-brand-cream border border-brand-stone rounded-full pl-5 pr-1 py-1 w-64 focus-within:border-brand-gold transition-colors"
              >
                <input
                  type="search"
                  name="q"
                  placeholder="Search"
                  aria-label="Search the site"
                  className="bg-transparent border-0 focus:outline-none focus:ring-0 mr-1 flex-1 text-sm text-brand-navy placeholder:text-brand-muted min-w-0"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="shrink-0 w-8 h-8 rounded-full bg-brand-gold hover:bg-brand-gold-dark transition-colors flex items-center justify-center text-white"
                >
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.45 4.39l3.58 3.58a.75.75 0 11-1.06 1.06l-3.58-3.58A7 7 0 012 9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </form>

              {/* Schedule & Register — PILL shape (reverted earlier square choice
                  per pixel-perfect match with live site) */}
              {nav?.header_cta ? (
                <Button
                  href={resolveHref(nav.header_cta.link, locale)}
                  variant="primary"
                  size="md"
                  shape="pill"
                  external={nav.header_cta.link.kind === "external"}
                  className="hidden sm:inline-flex whitespace-nowrap"
                >
                  {nav.header_cta.link.label}
                </Button>
              ) : (
                <Button
                  href={`${prefix}/ec/schedules`}
                  variant="primary"
                  size="md"
                  shape="pill"
                  className="hidden sm:inline-flex whitespace-nowrap"
                >
                  Schedule &amp; Register
                </Button>
              )}
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}

// Hover-dropdown. CSS-only (group / group-hover) — no JS state needed.
function AboutDropdown({
  items,
  dark = false,
}: {
  items: { label: string; href: string }[];
  dark?: boolean;
}) {
  const labelCls = dark
    ? "flex items-center gap-1 text-white hover:text-brand-gold transition-colors font-medium whitespace-nowrap text-xs"
    : "flex items-center gap-1 text-base font-semibold text-brand-navy hover:text-brand-gold transition-colors whitespace-nowrap";

  return (
    <div className="relative group flex items-center">
      <button type="button" className={labelCls} aria-haspopup="menu" aria-expanded="false">
        About Us
        <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <div
        className="absolute top-full right-0 mt-1 min-w-[240px] bg-white border border-brand-stone shadow-xl rounded-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50"
        role="menu"
      >
        <ul className="py-2">
          {items.map((item, i) => (
            <li key={i}>
              <a
                href={item.href}
                role="menuitem"
                className="block px-5 py-2.5 text-sm text-brand-navy hover:bg-brand-cream hover:text-brand-gold transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function resolveHref(
  link: { kind: string; external_url?: string; anchor_id?: string },
  locale: string,
): string {
  if (link.kind === "external" && link.external_url) return link.external_url;
  if (link.kind === "anchor" && link.anchor_id) return `#${link.anchor_id}`;
  return `/${locale}`;
}

function shortPrefix(locale: string): string {
  if (locale === "en") return "";
  if (locale === "de-DE") return "de";
  if (locale === "en-GB") return "en-gb";
  if (locale === "pt-BR") return "pt-br";
  if (locale === "ja-JP") return "ja";
  return locale.toLowerCase();
}
