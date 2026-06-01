import { factories } from '@strapi/strapi';
import type { Context } from 'koa';

export default factories.createCoreController('api::content-version.content-version', ({ strapi }) => ({
  /** GET /api/content-version/list?entity_uid=...&entity_document_id=...&entity_locale=...
   *  Lists versions for a specific entry. Admin-only — relies on the
   *  default users-permissions guard rejecting public callers (we never
   *  grant public read on this content type). */
  async list(ctx: Context) {
    const { entity_uid, entity_document_id, entity_locale } = ctx.query;
    if (!entity_uid || !entity_document_id) {
      return ctx.badRequest('entity_uid and entity_document_id are required');
    }
    const filters: Record<string, unknown> = {
      entity_uid,
      entity_document_id,
    };
    if (entity_locale) filters.entity_locale = entity_locale;

    const versions = await strapi.db.query('api::content-version.content-version').findMany({
      where: filters,
      orderBy: { createdAt: 'desc' },
      limit: 100,
    });
    return { data: versions };
  },

  /** POST /api/content-version/:id/restore
   *  Re-applies the stored snapshot back to the source entry. Returns the
   *  restored entry. Authenticated admin only. */
  async restore(ctx: Context) {
    const { id } = ctx.params;
    const version = await strapi.db
      .query('api::content-version.content-version')
      .findOne({ where: { id: Number(id) } });
    if (!version) return ctx.notFound('version not found');

    const result = await strapi
      .service('api::content-version.content-version')
      .restoreVersion(version, ctx.state?.user);
    return { data: result };
  },
}));
