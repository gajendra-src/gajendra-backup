import type { Core } from '@strapi/strapi';
import { ensureLocales } from './bootstrap/locales';
import { ensureDemoAdmin } from './bootstrap/admin';
import { ensurePublicReadPermissions } from './bootstrap/permissions';
import { seedDemoContent } from './bootstrap/seed';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const steps: Array<[string, () => Promise<void>]> = [
      ['locales',     () => ensureLocales(strapi)],
      ['admin',       () => ensureDemoAdmin(strapi)],
      ['permissions', () => ensurePublicReadPermissions(strapi)],
      ['seed',        () => seedDemoContent(strapi)],
    ];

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
