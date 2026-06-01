import type { StrapiApp } from '@strapi/strapi/admin';
import { VersionsPanel } from './extensions/content-history/VersionsPanel';

// Admin UI language packs to bundle.
//
// Without this list, Strapi v5 ships only English in the admin, and the
// Profile → Interface language dropdown shows just "English". The list below
// is what each admin user can pick from.
//
// Phase 1: en, de.
// Phase 2+: French, Italian, Dutch, Portuguese (BR + PT), Japanese, Korean,
// Thai, Turkish, Spanish, Swedish, Danish, Simplified Chinese — matching
// the 24-site programme. Trim later if specific languages have no users.
//
// After editing this list, rebuild the admin (`pnpm build` in cms/) so the
// language packs are bundled, then restart Strapi.

export default {
  config: {
    locales: [
      'de',     // Phase 1 — German (de-DE content locale)
      'fr',     // France + Canada Français
      'it',     // Italy
      'nl',     // Netherlands
      'pt-BR',  // Brazil
      'pt',     // Portugal
      'ja',     // Japan
      'ko',     // Korea
      'th',     // Thailand
      'tr',     // Turkey
      'es',     // Mexico + US-Español
      'sv',     // Sweden
      'dk',     // Denmark (Strapi locale code)
      'zh-Hans',// Hong Kong / Singapore
      // 'en' is always present and doesn't need to be listed.
    ],
  },
  bootstrap(app: StrapiApp) {
    // Content History — inject the Versions panel into the Content
    // Manager Edit View. Backed by api::content-version + the
    // version-history lifecycle hook.
    //
    // IMPORTANT: in Strapi 5.46 the only injection zone actually
    // *mounted* on the Edit View is `editView.right-links` (the
    // declared `editView.informations` zone is no longer rendered).
    // Using `right-links` puts our panel in the right rail under
    // DocumentActions (Publish/Save). Reference:
    // node_modules/@strapi/content-manager/dist/admin/pages/EditView/components/Panels.js
    app.getPlugin('content-manager').injectComponent('editView', 'right-links', {
      name: 'content-history-versions',
      Component: VersionsPanel,
    });
  },
};
