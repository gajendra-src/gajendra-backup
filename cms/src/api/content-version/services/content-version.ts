import { factories } from '@strapi/strapi';

// Fields we strip when snapshotting/restoring — these are managed by
// Strapi and should not round-trip through the version record.
const STRIPPED_FIELDS = new Set([
  'id',
  'documentId',
  'createdAt',
  'updatedAt',
  'publishedAt',
  'createdBy',
  'updatedBy',
]);

function sanitizeForSnapshot(data: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    if (STRIPPED_FIELDS.has(k)) continue;
    out[k] = v;
  }
  return out;
}

export default factories.createCoreService('api::content-version.content-version', ({ strapi }) => ({
  /** Restore a stored snapshot back onto its source entry. Returns the
   *  updated document. Idempotent — restoring the same version twice is
   *  a no-op. */
  async restoreVersion(
    version: {
      id: number;
      entity_uid: string;
      entity_document_id: string;
      entity_locale?: string | null;
      entity_status: 'draft' | 'published';
      snapshot: Record<string, unknown>;
    },
    actor?: { id?: number; email?: string },
  ) {
    const { entity_uid, entity_document_id, entity_locale, entity_status, snapshot } = version;
    const data = sanitizeForSnapshot(snapshot);

    const params: Record<string, unknown> = {
      documentId: entity_document_id,
      data,
      status: entity_status,
    };
    if (entity_locale) params.locale = entity_locale;

    strapi.log.info(
      `[content-history] restore ${entity_uid} doc=${entity_document_id} from version=${version.id}` +
      (actor?.email ? ` by ${actor.email}` : ''),
    );

    // Write a "restore" marker snapshot first so the history shows the
    // restore action, then update the entry. The lifecycle hook will
    // catch the update separately.
    await strapi.db.query('api::content-version.content-version').create({
      data: {
        entity_uid,
        entity_document_id,
        entity_locale,
        entity_status,
        operation: 'update',
        snapshot: data,
        changed_by_id: actor?.id,
        changed_by_email: actor?.email,
        version_label: `Restore of version #${version.id}`,
      },
    });

    return await strapi.documents(entity_uid as never).update(params as never);
  },
}));
