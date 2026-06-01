import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT'),
    },
  },
  secrets: {
    encryptionKey: env('ENCRYPTION_KEY'),
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
  },

  // Preview integration. When an editor opens a Page in the Content
  // Manager, Strapi v5 shows a "Preview" button that opens the URL
  // returned by `handler()` in a new tab. The URL points at the
  // frontend's preview endpoint, which enables Next.js draft mode and
  // re-renders with the draft entry.
  preview: {
    enabled: true,
    config: {
      allowedOrigins: env('PREVIEW_ALLOWED_ORIGINS', 'http://localhost:3000').split(','),
      handler: (uid: string, { documentId, locale, status }: { documentId: string; locale?: string; status?: string }) => {
        const webOrigin = env('WEB_PREVIEW_ORIGIN', 'http://localhost:3000');
        const secret = env('WEB_PREVIEW_SECRET', 'dev-preview-secret');
        const sp = new URLSearchParams({
          secret,
          uid,
          documentId,
          status: status ?? 'draft',
        });
        if (locale) sp.set('locale', locale);
        return `${webOrigin}/api/preview/enter?${sp.toString()}`;
      },
    },
  },

  // NOTE: admin UI language packs are configured in src/admin/app.tsx via
  // `config.locales`, NOT in this file. See that file for the active list.
});

export default config;
