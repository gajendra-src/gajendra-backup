import type { Core } from '@strapi/strapi';

export const DEMO_LOCALES = [
  { code: 'en',    name: 'English (United States)',  isDefault: true  },
  { code: 'en-GB', name: 'English (United Kingdom)', isDefault: false },
  { code: 'de-DE', name: 'Deutsch (Deutschland)',    isDefault: false },
  { code: 'pt-BR', name: 'Português (Brasil)',       isDefault: false },
  { code: 'ja-JP', name: '日本語 (日本)',               isDefault: false },
];

export async function ensureLocales(strapi: Core.Strapi) {
  const localesService = strapi.plugin('i18n').service('locales');
  const existing = await localesService.find();
  const existingCodes = new Set(existing.map((l: { code: string }) => l.code));

  for (const locale of DEMO_LOCALES) {
    if (!existingCodes.has(locale.code)) {
      await localesService.create({
        code: locale.code,
        name: locale.name,
        isDefault: locale.isDefault,
      });
      strapi.log.info(`[bootstrap] Created locale: ${locale.code} (${locale.name})`);
    }
  }

  const enLocale = await localesService.findByCode('en');
  if (enLocale && !enLocale.isDefault) {
    await localesService.setDefaultLocale({ code: 'en' });
    strapi.log.info('[bootstrap] Set en as default locale');
  }
}
