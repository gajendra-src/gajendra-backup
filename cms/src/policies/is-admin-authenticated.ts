// Policy: gate a route so only callers with a valid Strapi ADMIN JWT
// pass. Used by the Content Version routes — the Content History admin
// panel calls them with the admin's session JWT in the Authorization
// header.
//
// Why custom decoding: routes under /api/* are processed by the
// users-permissions plugin's auth middleware, which validates
// END-USER JWTs (auth-plugin users), not admin-panel JWTs. Admin JWTs
// are issued by `admin::admin` token service. We decode + verify the
// bearer token here against the admin token service.

import type { Core } from '@strapi/strapi';
import type { Context } from 'koa';
import jwt from 'jsonwebtoken';

export default async (
  policyContext: { request: Context['request']; state: Context['state']; throw?: (msg: string) => void },
  _config: unknown,
  { strapi }: { strapi: Core.Strapi },
) => {
  const authHeader =
    (policyContext.request.header.authorization as string | undefined) ||
    (policyContext.request.header.Authorization as string | undefined);

  if (!authHeader || !authHeader.toLowerCase().startsWith('bearer ')) {
    return false;
  }
  const token = authHeader.slice(7).trim();

  // Verify against the admin JWT secret (config/admin.ts → auth.secret).
  const secret = strapi.config.get('admin.auth.secret') as string | undefined;
  if (!secret) {
    strapi.log.warn('[content-history] admin.auth.secret not configured');
    return false;
  }
  try {
    const payload = jwt.verify(token, secret) as Record<string, unknown>;
    // Strapi v5 admin access tokens have payload shape:
    //   { userId: string, sessionId: string, type: 'access', iat, exp }
    // userId is the admin::user row id, serialized as a string.
    const userIdRaw = payload.userId ?? payload.id ?? payload.adminUserId ?? payload.sub;
    const userId = userIdRaw != null ? Number(userIdRaw) : NaN;
    if (!Number.isFinite(userId)) {
      strapi.log.warn(`[content-history] jwt has no user id; payload=${JSON.stringify(payload).slice(0, 200)}`);
      return false;
    }
    const admin = await strapi.db.query('admin::user').findOne({ where: { id: userId } });
    if (!admin) {
      strapi.log.warn(`[content-history] no admin user for id=${payload.id}`);
      return false;
    }
    (policyContext.state as Record<string, unknown>).user = admin;
    return true;
  } catch (err) {
    strapi.log.warn(`[content-history] jwt verify failed: ${(err as Error).message}`);
    return false;
  }
};
