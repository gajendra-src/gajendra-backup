import type { Core } from '@strapi/strapi';
import { ensureLocales } from './bootstrap/locales';
import { ensureDemoAdmin } from './bootstrap/admin';
import { ensurePublicReadPermissions } from './bootstrap/permissions';
import { seedDemoContent } from './bootstrap/seed';
import { uploadCloneAssets, seedClonedPages } from './bootstrap/seed-cloned-pages';
import { clonedPages } from './bootstrap/cloned-pages-data';
import { registerRevalidateHook } from './lifecycles/revalidate';
import { registerVersionHistoryHooks } from './lifecycles/version-history';

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    try {
      registerRevalidateHook(strapi);
    } catch (err) {
      strapi.log.error(`[register] revalidate hook setup failed: ${(err as Error).message}`);
    }
    try {
      registerVersionHistoryHooks(strapi);
    } catch (err) {
      strapi.log.error(`[register] version-history hook setup failed: ${(err as Error).message}`);
    }
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const steps: Array<[string, () => Promise<void>]> = [
      ['locales',     () => ensureLocales(strapi)],
      ['admin',       () => ensureDemoAdmin(strapi)],
      ['permissions', () => ensurePublicReadPermissions(strapi)],
      ['seed',        () => seedDemoContent(strapi)],
    ];

    // Opt-in: SEED_CLONES=true seeds the cloned pages from
    // landmarkworldwide.com into Strapi. Idempotent — re-running creates
    // duplicates today (TODO: upsert by slug). Runs separately from the
    // demo seed so we can iterate on cloned content without re-wiping
    // the demo data.
    if (process.env.SEED_CLONES === 'true') {
      steps.push(['clone-pages', async () => {
        const uploads = await uploadCloneAssets(strapi);
        await seedClonedPages(strapi, clonedPages, uploads);
      }]);
    }

    for (const [name, fn] of steps) {
      try {
        await fn();
      } catch (err) {
        strapi.log.error(`[bootstrap] Step "${name}" failed: ${(err as Error).message}`);
        strapi.log.error((err as Error).stack ?? '');
      }
    }
  },
};
