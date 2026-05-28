import type { Core } from '@strapi/strapi';

const DEMO_ADMIN_EMAIL = process.env.DEMO_ADMIN_EMAIL || 'demo@landmark.local';
const DEMO_ADMIN_PASSWORD = process.env.DEMO_ADMIN_PASSWORD || 'Demo12345!';

export async function ensureDemoAdmin(strapi: Core.Strapi) {
  const existing = await strapi.db.query('admin::user').findOne({
    where: { email: DEMO_ADMIN_EMAIL },
  });
  if (existing) {
    return;
  }

  const superAdminRole = await strapi.service('admin::role').getSuperAdmin();
  if (!superAdminRole) {
    strapi.log.warn('[bootstrap] Super Admin role missing, skipping demo admin creation');
    return;
  }

  await strapi.service('admin::user').create({
    email: DEMO_ADMIN_EMAIL,
    password: DEMO_ADMIN_PASSWORD,
    firstname: 'Demo',
    lastname: 'Admin',
    roles: [superAdminRole.id],
    isActive: true,
  });

  strapi.log.info(`[bootstrap] Created demo super admin: ${DEMO_ADMIN_EMAIL} / ${DEMO_ADMIN_PASSWORD}`);
}
