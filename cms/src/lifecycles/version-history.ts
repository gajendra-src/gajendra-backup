// Registers global database lifecycle hooks that capture snapshots of
// every editorial content type into api::content-version before the
// write completes. Powers the Content History admin panel.
//
// Coverage: every collection type EXCEPT a small denylist (the version
// table itself, plus PII-adjacent tables like consent records). Per
// user's request: "Every content type".
//
// Snapshot strategy:
//   beforeUpdate → fetch current row state, write it as a snapshot
//                  tagged operation:'update'. (We snapshot the OLD
//                  state, not the new — so versions represent "what it
//                  was before this change".)
//   afterCreate  → write the newly-created state as operation:'create'.
//                  Gives an initial baseline so restore-to-first works.
//   beforeDelete → write the final state as operation:'delete'.
//
// Author attribution:
//   We pull the admin user out of the running Koa context via Strapi's
//   request-context helper. When the lifecycle fires outside a request
//   (seed scripts, programmatic ops), changed_by_* are null.
//
// Draft-vs-published lineage:
//   entity_status carries 'draft' or 'published' so the Versions panel
//   can show separate timelines. When the operation is 'publish', we
//   also stamp the corresponding prior draft snapshot's
//   promoted_to_published_at — that's the lineage link.

import type { Core } from '@strapi/strapi';

// Tables we deliberately do NOT snapshot.
const DENYLIST_UIDS = new Set([
  'api::content-version.content-version', // would recurse infinitely
  'api::consent-record.consent-record',   // PII; not editorial
  // Strapi-internal tables (admin users, files, etc.) are not auto-hooked;
  // we only register on api::* content types via the loop below.
]);

type AdminUser = { id?: number; email?: string };

function getActor(strapi: Core.Strapi): AdminUser | undefined {
  // Strapi v5 exposes the active request context via strapi.requestContext.
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const reqCtx = (strapi as any).requestContext?.get?.();
    if (!reqCtx) return undefined;
    const state = reqCtx.state as Record<string, unknown> | undefined;
    if (!state) return undefined;
    const user = (state.user as AdminUser | undefined)
      ?? ((state.auth as { credentials?: AdminUser } | undefined)?.credentials);
    return user && user.id ? user : undefined;
  } catch {
    return undefined;
  }
}

async function snapshotEntry(
  strapi: Core.Strapi,
  uid: string,
  entry: Record<string, unknown>,
  operation: 'create' | 'update' | 'publish' | 'unpublish' | 'delete',
) {
  if (!entry) return;
  const actor = getActor(strapi);
  const status: 'draft' | 'published' =
    (entry.publishedAt as string | null | undefined) ? 'published' : 'draft';

  try {
    await strapi.db.query('api::content-version.content-version').create({
      data: {
        entity_uid: uid,
        entity_document_id: String(entry.documentId ?? entry.id ?? ''),
        entity_locale: (entry.locale as string | undefined) ?? null,
        entity_status: status,
        operation,
        snapshot: entry,
        changed_by_id: actor?.id ?? null,
        changed_by_email: actor?.email ?? null,
      },
    });

    // Draft-vs-published lineage: when this snapshot represents a
    // publish event, mark the most recent prior draft snapshot of the
    // same entry as "promoted". That gives the Versions panel a clean
    // "this draft became published on X" link.
    if (operation === 'publish' && entry.documentId) {
      const lastDraft = await strapi.db
        .query('api::content-version.content-version')
        .findOne({
          where: {
            entity_uid: uid,
            entity_document_id: String(entry.documentId),
            entity_locale: (entry.locale as string | undefined) ?? null,
            entity_status: 'draft',
            promoted_to_published_at: { $null: true },
          },
          orderBy: { createdAt: 'desc' },
        });
      if (lastDraft) {
        await strapi.db.query('api::content-version.content-version').update({
          where: { id: lastDraft.id },
          data: { promoted_to_published_at: new Date().toISOString() },
        });
      }
    }
  } catch (err) {
    strapi.log.warn(`[content-history] snapshot failed for ${uid}: ${(err as Error).message}`);
  }
}

export function registerVersionHistoryHooks(strapi: Core.Strapi) {
  const contentTypes = strapi.contentTypes;
  let registered = 0;
  for (const [uid, def] of Object.entries(contentTypes)) {
    if (!uid.startsWith('api::')) continue;
    if (DENYLIST_UIDS.has(uid)) continue;
    if ((def as { kind?: string }).kind !== 'collectionType') continue;

    strapi.db.lifecycles.subscribe({
      models: [uid],

      async afterCreate(event) {
        const result = event.result as Record<string, unknown> | undefined;
        if (result) await snapshotEntry(strapi, uid, result, 'create');
      },

      async beforeUpdate(event) {
        const { where } = event.params as { where: { id?: number; documentId?: string } };
        if (!where) return;
        try {
          const existing = await strapi.db.query(uid as never).findOne({ where });
          if (existing) await snapshotEntry(strapi, uid, existing as Record<string, unknown>, 'update');
        } catch (err) {
          strapi.log.warn(`[content-history] beforeUpdate snapshot failed for ${uid}: ${(err as Error).message}`);
        }
      },

      async beforeDelete(event) {
        const { where } = event.params as { where: { id?: number; documentId?: string } };
        if (!where) return;
        try {
          const existing = await strapi.db.query(uid as never).findOne({ where });
          if (existing) await snapshotEntry(strapi, uid, existing as Record<string, unknown>, 'delete');
        } catch (err) {
          strapi.log.warn(`[content-history] beforeDelete snapshot failed for ${uid}: ${(err as Error).message}`);
        }
      },
    });
    registered += 1;
  }
  strapi.log.info(`[content-history] hooks registered for ${registered} content types`);
}
