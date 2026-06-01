import Image from "next/image";
import type { ReactElement } from "react";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/lib/locales";
import type { SiteNavigationEntry } from "@/lib/strapi";

// Footer rewrite to match landmarkworldwide.com:
//   - Branded logo variant (TODO: needs the dotted-circle SVG asset; until
//     then the regular landmark-logo.svg is used)
//   - Simple single-row footer nav (Privacy | Terms | Contact | LandmarkConnect)
//   - X (Twitter) icon between Facebook and YouTube; icon-only social links
//   - "Also of Interest" section with 3 program links
//   - Updated copyright text

const SOCIAL_ICONS: Record<string, ReactElement> = {
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

function socialIconKey(label: string): string {
  const l = label.toLowerCase();
  if (l.includes("face")) return "facebook";
  if (l.includes("twitter") || l === "x") return "x";
  if (l.includes("you")) return "youtube";
  if (l.includes("link")) return "linkedin";
  return "x";
}

// Social links matching the live landmarkworldwide.com footer exactly,
// in the same order: LinkedIn → Facebook → X → YouTube.
// If Strapi nav.social_links has entries we render those instead.
const DEFAULT_SOCIAL_LINKS: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/school/landmark/" },
  { label: "Facebook", href: "https://www.facebook.com/Landmark-79075676234/" },
  { label: "X",        href: "https://twitter.com/landmarkforum" },
  { label: "YouTube",  href: "https://www.youtube.com/c/landmarkforum" },
];

// "Also of Interest" — 3 program links shown in the footer. Populated from
// site-navigation.also_of_interest once that field is editor-managed; falls
// back to these defaults.
const DEFAULT_ALSO_OF_INTEREST: { label: string; href: string }[] = [
  { label: "Advanced Communication Forum Programs",         href: "/advanced-programs/communication-programs" },
  { label: "Master Class Seminar: Relationships: The…",     href: "/advanced-programs/master-class-series/relationship-the-basics" },
  { label: "Master Class Seminar: Creating Happiness: The…", href: "/advanced-programs/master-class-series/creating-happiness-the-sheer-joy-of-being-alive" },
];

// Hardcoded footer nav matching live site.
const DEFAULT_FOOTER_LINKS: { label: string; href: string; external?: boolean }[] = [
  { label: "Privacy Policy",            href: "/privacypolicy" },
  { label: "Terms of Use",              href: "/terms-of-use" },
  { label: "Contact Us",                href: "/contactus" },
  { label: "LandmarkConnect Community", href: "https://landmarkconnect.com", external: true },
];

type FooterNavWithAlso = SiteNavigationEntry & {
  also_of_interest?: { label: string; href: string }[];
};

export function Footer({
  locale,
  nav,
}: {
  locale: Locale;
  nav: SiteNavigationEntry | null;
}) {
  const prefix = locale === "en" ? "" : `/${shortPrefix(locale)}`;
  const navExt = nav as FooterNavWithAlso | null;

  const alsoOfInterest =
    (navExt?.also_of_interest && navExt.also_of_interest.length > 0
      ? navExt.also_of_interest
      : DEFAULT_ALSO_OF_INTEREST
    ).map((i) => ({ label: i.label, href: i.href.startsWith("http") ? i.href : `${prefix}${i.href}` }));

  const socials =
    (nav?.social_links && nav.social_links.length > 0
      ? nav.social_links.map((s) => ({ label: s.label, href: s.external_url ?? "#" }))
      : DEFAULT_SOCIAL_LINKS);

  return (
    <footer className="mt-24 bg-brand-navy text-white">
      <Container>
        <div className="py-14 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Logo column — uses the branded footer variant (wordmark + stipple-dot
              constellation) extracted from the live landmarkworldwide.com. */}
          <div className="md:col-span-4">
            <Image
              src="/landmark-footer-logo.svg"
              alt="Landmark Worldwide"
              width={103}
              height={83}
              className="h-20 w-auto mb-6"
            />
            <p className="text-sm text-white/70 leading-relaxed">
              Since 1991. 3.5 million graduates. 90+ countries.
            </p>
            {nav?.regional_phone && (
              <p className="text-sm text-white/70 mt-4">
                <span className="text-brand-gold">▸</span> {nav.regional_phone}
              </p>
            )}
          </div>

          {/* Also of Interest column */}
          <div className="md:col-span-8">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold mb-4">
              Also of Interest
            </h4>
            <ul className="space-y-3">
              {alsoOfInterest.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom strip: simplified single-row nav + copyright + social icons */}
        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {DEFAULT_FOOTER_LINKS.map((l, i) => (
              <a
                key={i}
                href={l.external ? l.href : `${prefix}${l.href}`}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noopener noreferrer" : undefined}
                className="hover:text-white whitespace-nowrap"
              >
                {l.label}
              </a>
            ))}
          </div>
          <span className="whitespace-nowrap">
            Copyright © {new Date().getFullYear()} Landmark Worldwide. All Rights Reserved
          </span>
          <div className="flex items-center gap-4">
            {socials.map((s, i) => {
              const key = socialIconKey(s.label);
              return (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  {SOCIAL_ICONS[key]}
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </footer>
  );
}

function shortPrefix(locale: string): string {
  if (locale === "en") return "";
  if (locale === "de-DE") return "de";
  if (locale === "en-GB") return "en-gb";
  if (locale === "pt-BR") return "pt-br";
  if (locale === "ja-JP") return "ja";
  return locale.toLowerCase();
}
