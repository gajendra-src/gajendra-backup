// Strapi Preview entry. Strapi's admin opens this URL in a new tab when
// an editor clicks the "Preview" button on a content entry.
//
// Query params (set by `config/admin.ts` preview.handler in cms):
//   secret      — must match WEB_PREVIEW_SECRET (or dev fallback)
//   uid         — Strapi content-type uid, e.g. 'api::page.page'
//   documentId  — the entry's document id
//   locale      — entry locale (optional, e.g. 'en' / 'de-DE')
//   status      — 'draft' | 'published' (defaults to draft)
//
// Flow:
//   1. Validate the secret.
//   2. Look up the entry's slug from Strapi (so we know the public URL).
//   3. Enable Next.js draft mode (sets a same-site cookie).
//   4. Redirect to the entry's public URL — which will then render
//      draft data because draft mode is on and getPageBySlug honors it.
//
// To exit preview mode, hit /api/preview/exit.

import { draftMode } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { URL_PREFIX_TO_LOCALE, LOCALE_TO_URL_PREFIX, isLocale, DEFAULT_LOCALE, type Locale } from '@/lib/locales';

const STRAPI_URL = process.env.STRAPI_URL ?? 'http://localhost:1337';
const PREVIEW_SECRET = process.env.WEB_PREVIEW_SECRET ?? 'dev-preview-secret';

function urlPathForEntry(uid: string, slug: string, locale: Locale): string {
  const prefix = LOCALE_TO_URL_PREFIX[locale];
  const localeSegment = prefix ? `/${prefix}` : '';
  if (uid === 'api::page.page') {
    // Page slugs are stored with a leading slash, e.g. '/about-us'.
    return `${localeSegment}${slug.startsWith('/') ? slug : `/${slug}`}`;
  }
  if (uid === 'api::program.program') return `${localeSegment}/programs/${slug}`;
  // Generic fallback — same shape as a Page.
  return `${localeSegment}/${slug}`;
}

async function fetchEntrySlug(uid: string, documentId: string, status: string): Promise<string | null> {
  // Strapi's documents API: /api/{plural}/{documentId}?status=draft
  // Map uid -> plural path
  const pluralByUid: Record<string, string> = {
    'api::page.page': 'pages',
    'api::program.program': 'programs',
    'api::article.article': 'articles',
  };
  const plural = pluralByUid[uid];
  if (!plural) return null;
  const url = `${STRAPI_URL}/api/${plural}/${documentId}?status=${status}`;
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json() as { data?: { slug?: string } };
    return json.data?.slug ?? null;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const secret = sp.get('secret');
  const uid = sp.get('uid');
  const documentId = sp.get('documentId');
  const localeParam = sp.get('locale') ?? DEFAULT_LOCALE;
  const status = sp.get('status') ?? 'draft';

  if (secret !== PREVIEW_SECRET) {
    return NextResponse.json({ error: 'invalid preview secret' }, { status: 401 });
  }
  if (!uid || !documentId) {
    return NextResponse.json({ error: 'uid and documentId required' }, { status: 400 });
  }

  const locale: Locale = isLocale(localeParam) ? localeParam : DEFAULT_LOCALE;
  const slug = await fetchEntrySlug(uid, documentId, status);
  if (!slug) {
    return NextResponse.json({ error: `no entry found for ${uid} ${documentId}` }, { status: 404 });
  }

  const path = urlPathForEntry(uid, slug, locale);

  // Enable Next.js draft mode. The same-site cookie persists until
  // /api/preview/exit clears it.
  const draft = await draftMode();
  draft.enable();

  return NextResponse.redirect(new URL(path, req.url));
}

void URL_PREFIX_TO_LOCALE; // imported for type completeness
