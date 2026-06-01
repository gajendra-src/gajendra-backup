// Consent banner config helpers. Server-side reads the vendor + account ID
// from global-settings; client-side context (in components/consent/) tracks
// what categories the visitor has granted.

import { STRAPI_API } from "./strapi";

export type ConsentVendor = "none" | "cookiebot" | "usercentrics" | "in-house";

export type ConsentVendorConfig = {
  vendor: ConsentVendor;
  account_id?: string; // Cookiebot domain key, Usercentrics settings ID, etc.
};

export const CONSENT_CATEGORIES = [
  "necessary",   // always granted, doesn't need consent
  "preferences", // language switcher state etc.
  "statistics",  // analytics (GTM/GA)
  "marketing",   // ad pixels, third-party trackers
  "embeds",      // third-party iframe embeds (Vimeo, Rapt, social)
] as const;

export type ConsentCategory = (typeof CONSENT_CATEGORIES)[number];

export type ConsentState = Record<ConsentCategory, boolean>;

export const DEFAULT_CONSENT_STATE: ConsentState = {
  necessary: true,
  preferences: false,
  statistics: false,
  marketing: false,
  embeds: false,
};

export async function getConsentVendorConfig(): Promise<ConsentVendorConfig> {
  try {
    const res = await fetch(`${STRAPI_API}/global-setting`, { cache: "no-store" });
    if (!res.ok) return { vendor: "none" };
    const data = (await res.json()) as {
      data: { consent_vendor?: ConsentVendor; consent_vendor_account_id?: string };
    };
    return {
      vendor: data.data?.consent_vendor ?? "none",
      account_id: data.data?.consent_vendor_account_id,
    };
  } catch (err) {
    console.warn("[consent] could not fetch global-setting; defaulting to vendor: none", err);
    return { vendor: "none" };
  }
}
