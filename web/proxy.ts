// Next.js 16 proxy (formerly "middleware").
//
// Single-domain architecture (locked 2026-05-30):
//   - landmarkworldwide.com is the canonical domain.
//   - `en` is the default locale and lives at the ROOT (no URL prefix).
//   - Every other locale lives under its short URL prefix:
//       /de/...     → de-DE
//       /en-gb/...  → en-GB
//       /pt-br/...  → pt-BR
//       /ja/...     → ja-JP
//   - landmarkworldwide.de (and Phase 2+ the other 22 ccTLDs) are 301
//     sources only — every URL on those domains permanently redirects to
//     the matching /<locale>/<path> on the consolidated origin.
//
// What this proxy does, in order:
//   1. Cross-domain consolidation: any *.landmarkworldwide.de host →
//      301 redirect to landmarkworldwide.com/de/<path> (with a few
//      explicit path renames baked in for the URL inventory).
//   2. Bypass internal / static asset paths.
//   3. If pathname starts with a short URL prefix (/de/, /pt-br/, ...) →
//      internal REWRITE to the full locale code (/de-DE/..., /pt-BR/...)
//      so the app/[locale]/ tree handles it. URL in the browser keeps the
//      short prefix.
//   4. If pathname starts with an explicit full locale code (/de-DE/) →
//      301 to the canonical short-prefix URL (/de/).
//   5. No prefix → internal rewrite to /en/<path> (default locale).

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  URL_PREFIX_TO_LOCALE,
  LOCALE_TO_URL_PREFIX,
  type Locale,
} from "./lib/locales";

// Lowercased view of LOCALE_TO_URL_PREFIX for case-insensitive lookup when
// the user types a full locale code in the URL (e.g. /de-DE/, /De-de/, etc.).
const LOWERCASE_LOCALE_TO_URL_PREFIX: Record<string, string> = Object.fromEntries(
  Object.entries(LOCALE_TO_URL_PREFIX).map(([k, v]) => [k.toLowerCase(), v]),
);

const PUBLIC_ASSET_PATTERNS = [
  /^\/_next\//,
  /^\/api\//,
  /^\/favicon/,
  /^\/robots\.txt/,
  /^\/sitemap/,
  /\.[a-z0-9]{2,5}$/i, // static assets like /foo/bar.svg
];

// Path overrides for cross-domain .de → .com/de consolidation. These run
// BEFORE the generic /de/<path> catch-all so they take precedence.
const DE_PATH_OVERRIDES: Record<string, string> = {
  "/about/contact-us": "/de/contactus",
  "/termsofuse": "/de/terms-of-use",
};

function isPublicAsset(pathname: string): boolean {
  return PUBLIC_ASSET_PATTERNS.some((p) => p.test(pathname));
}

function buildCrossDomainTarget(pathname: string): string {
  if (pathname in DE_PATH_OVERRIDES) return DE_PATH_OVERRIDES[pathname];
  if (pathname === "/" || pathname === "") return "/de";
  if (pathname.startsWith("/de/")) return pathname;
  return "/de" + pathname;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = (request.headers.get("host") ?? "").toLowerCase();

  // 1. Cross-domain consolidation: any *.landmarkworldwide.de host →
  //    301 to .com/de/...
  if (host.endsWith("landmarkworldwide.de")) {
    const targetPath = buildCrossDomainTarget(pathname);
    const url = new URL(`https://www.landmarkworldwide.com${targetPath}${search}`);
    return NextResponse.redirect(url, 301);
  }

  // 2. Bypass internal / static
  if (isPublicAsset(pathname)) return;

  // 3. Short URL prefix → full locale code (internal rewrite, URL unchanged)
  const segments = pathname.split("/").filter(Boolean);
  const firstSeg = segments[0]?.toLowerCase();
  const matchedLocale: Locale | undefined =
    firstSeg && firstSeg in URL_PREFIX_TO_LOCALE
      ? URL_PREFIX_TO_LOCALE[firstSeg]
      : undefined;

  if (matchedLocale) {
    const rest = segments.slice(1).join("/");
    const url = request.nextUrl.clone();
    url.pathname = "/" + matchedLocale + (rest ? "/" + rest : "");
    return NextResponse.rewrite(url);
  }

  // 4. Canonicalize: if the user typed an explicit full locale code
  //    (e.g. /de-DE/foo, /pt-BR/foo) → 301 to the short-prefix
  //    canonical form (/de/foo, /pt-br/foo).
  if (firstSeg && /^[a-z]{2}(-[a-z]{2,4})?$/i.test(firstSeg)) {
    const shortPrefix = LOWERCASE_LOCALE_TO_URL_PREFIX[firstSeg];
    if (shortPrefix !== undefined && shortPrefix !== firstSeg) {
      const rest = segments.slice(1).join("/");
      const url = request.nextUrl.clone();
      url.pathname = "/" + (shortPrefix || "") + (rest ? "/" + rest : "");
      return NextResponse.redirect(url, 301);
    }
  }

  // 5. No recognized prefix → default locale (en), internal rewrite
  const url = request.nextUrl.clone();
  url.pathname = "/" + DEFAULT_LOCALE + (pathname === "/" ? "" : pathname);
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
