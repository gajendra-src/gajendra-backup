"use client";

// Usercentrics CMP loader. Stub for Phase 1 — wires the Usercentrics script
// with the settings ID from global-settings, listens for Usercentrics's
// onConsentChanged event, forwards into CmpProvider.

import Script from "next/script";
import { useEffect } from "react";
import type { ConsentState } from "@/lib/consent";

type Props = { accountId: string };

type UCConsentEvent = {
  detail: {
    consents: { templateId: string; status: boolean; categorySlug?: string }[];
  };
};

declare global {
  interface Window {
    UC_UI?: {
      showSecondLayer: () => void;
    };
  }
}

export function UsercentricsLoader({ accountId }: Props) {
  useEffect(() => {
    function handle(ev: Event) {
      const e = ev as unknown as UCConsentEvent;
      const next: Partial<ConsentState> = {};
      for (const c of e.detail?.consents ?? []) {
        const slug = c.categorySlug?.toLowerCase() ?? "";
        if (slug.includes("preference") || slug.includes("functional")) next.preferences = c.status;
        if (slug.includes("statistic") || slug.includes("analytic")) next.statistics = c.status;
        if (slug.includes("marketing")) next.marketing = c.status;
        if (slug.includes("media") || slug.includes("embed") || slug.includes("social")) {
          next.embeds = c.status;
        }
      }
      window.dispatchEvent(new CustomEvent("landmark:consent-changed", { detail: next }));
    }

    function openSettings() {
      window.UC_UI?.showSecondLayer();
    }

    window.addEventListener("ucEvent", handle as EventListener);
    window.addEventListener("landmark:open-cmp-settings", openSettings);

    return () => {
      window.removeEventListener("ucEvent", handle as EventListener);
      window.removeEventListener("landmark:open-cmp-settings", openSettings);
    };
  }, [accountId]);

  return (
    <Script
      id="usercentrics-cmp"
      src="https://app.usercentrics.eu/browser-ui/latest/loader.js"
      data-settings-id={accountId}
      async
      strategy="beforeInteractive"
    />
  );
}
