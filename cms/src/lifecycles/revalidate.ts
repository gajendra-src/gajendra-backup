import type { Core } from '@strapi/strapi';

const ALL_LOCALES = ['en', 'en-GB', 'de-DE', 'pt-BR', 'ja-JP'];

// Models that, when changed, only affect their own page route.
// Anything else falls back to revalidating all locale roots.
const PATH_BUILDERS: Record<string, (entry: Record<string, unknown>) => string[]> = {
  'api::page.page': (e) => {
    const slug = String(e.slug ?? '').replace(/^\//, '');
    const locale = String(e.locale ?? 'en');
    return slug === '' ? [`/${locale}`] : [`/${locale}/${slug}`];
  },
  'api::program.program': (e) => {
    const slug = String(e.slug ?? '');
    const locale = String(e.locale ?? 'en');
    return slug ? [`/${locale}/programs/${slug}`] : [`/${locale}`];
  },
};

// Models whose changes affect every route (header/footer/globals).
const GLOBAL_MODELS = new Set([
  'api::global-setting.global-setting',
  'api::site-navigation.site-navigation',
]);

// Models the subscriber should ignore entirely.
const IGNORED_PREFIXES = ['admin::', 'plugin::', 'strapi::'];

function computePaths(uid: string, entry: Record<string, unknown>): string[] {
  if (GLOBAL_MODELS.has(uid)) {
    return ALL_LOCALES.map((l) => `/${l}`);
  }
  const builder = PATH_BUILDERS[uid];
  if (builder) return builder(entry);
  // Default: revalidate all locale roots — safe, low cost.
  return ALL_LOCALES.map((l) => `/${l}`);
}

async function postRevalidate(strapi: Core.Strapi, paths: string[], reason: string) {
  const url = process.env.WEB_REVALIDATE_URL;
  const secret = process.env.REVALIDATE_SECRET;
  if (!url || !secret) {
    strapi.log.warn('[revalidate] WEB_REVALIDATE_URL or REVALIDATE_SECRET not set; skipping');
    return;
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-revalidate-secret': secret },
      body: JSON.stringify({ paths, reason }),
    });
    if (!res.ok) {
      strapi.log.warn(`[revalidate] POST ${url} → ${res.status} (${reason})`);
    } else {
      strapi.log.info(`[revalidate] ${reason} → ${paths.join(', ')}`);
    }
  } catch (err) {
    strapi.log.warn(`[revalidate] fetch failed for ${reason}: ${(err as Error).message}`);
  }
}

export function registerRevalidateHook(strapi: Core.Strapi) {
  strapi.db.lifecycles.subscribe(async (event) => {
    try {
      const action = String((event as { action?: string }).action ?? '');
      const uid = String((event as { model?: { uid?: string } }).model?.uid ?? '');

      if (!uid || IGNORED_PREFIXES.some((p) => uid.startsWith(p))) return;
      if (!['afterUpdate', 'afterCreate', 'afterDelete'].includes(action)) return;

      const result = (event as { result?: Record<string, unknown> }).result ?? {};
      const paths = computePaths(uid, result);
      if (paths.length === 0) return;

      // Fire-and-forget; never block a Strapi write on the webhook.
      void postRevalidate(strapi, paths, `${uid}:${action}`);
    } catch (err) {
      strapi.log.warn(`[revalidate] hook error: ${(err as Error).message}`);
    }
  });
}
