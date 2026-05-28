import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LOCALE_CODES, pickLocaleFromAcceptLanguage } from "./lib/locales";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip Next.js internals, static, and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return;
  }

  const hasLocale = LOCALE_CODES.some(
    code => pathname === `/${code}` || pathname.startsWith(`/${code}/`),
  );

  if (hasLocale) return;

  // Pick locale from Accept-Language, or honour a sticky cookie
  const cookieLocale = request.cookies.get("LANDMARK_LOCALE")?.value;
  const detectedLocale =
    (cookieLocale && LOCALE_CODES.includes(cookieLocale as never) && cookieLocale) ||
    pickLocaleFromAcceptLanguage(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = `/${detectedLocale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon|.*\\..*).*)"],
};
