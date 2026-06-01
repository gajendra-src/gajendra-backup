import type { Core } from '@strapi/strapi';

const PUBLIC_READ_TYPES = [
  'api::page.page',
  'api::program.program',
  'api::coach.coach',
  'api::testimonial.testimonial',
  'api::article.article',
  'api::resource.resource',
  'api::center.center',
  'api::expert-opinion.expert-opinion',
  'api::legal-content.legal-content',
  'api::tag.tag',
  'api::lead-form-config.lead-form-config',
  'api::global-setting.global-setting',
  'api::site-navigation.site-navigation',
  'api::impressum.impressum',
  'api::seminar-instance.seminar-instance',
  'api::leader.leader',
  'api::office.office',
  // NOTE: api::consent-record.consent-record is deliberately NOT public.
  // Consent records contain PII-adjacent data (IP hashes, UA, etc.) — admin/service-account only.
];

const READ_ACTIONS = ['find', 'findOne'];

export async function ensurePublicReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' }, populate: ['permissions'] });

  if (!publicRole) {
    strapi.log.warn('[bootstrap] Public role not found, skipping permissions');
    return;
  }

  const existing = new Set(
    (publicRole.permissions ?? []).map(
      (p: { action: string }) => p.action,
    ),
  );

  const toCreate: { action: string; role: number }[] = [];
  for (const type of PUBLIC_READ_TYPES) {
    for (const action of READ_ACTIONS) {
      const actionKey = `${type}.${action}`;
      if (!existing.has(actionKey)) {
        toCreate.push({ action: actionKey, role: publicRole.id });
      }
    }
  }

  for (const p of toCreate) {
    await strapi.query('plugin::users-permissions.permission').create({ data: p });
  }

  if (toCreate.length > 0) {
    strapi.log.info(
      `[bootstrap] Granted public read permissions on ${toCreate.length} actions`,
    );
  }
}
