"use client";

// Cookiebot CMP loader. Stub for Phase 1 — wires the Cookiebot script tag
// with the domain key from global-settings, and listens for Cookiebot's
// CookiebotOnAccept / CookiebotOnDecline events to forward into our
// CmpProvider via the landmark:consent-changed CustomEvent.

import Script from "next/script";
import { useEffect } from "react";
import type { ConsentState } from "@/lib/consent";

type Props = { accountId: string };

type CookiebotGlobal = {
  consent: {
    necessary: boolean;
    preferences: boolean;
    statistics: boolean;
    marketing: boolean;
  };
  renew: () => void;
};

declare global {
  interface Window {
    Cookiebot?: CookiebotGlobal;
  }
}

export function CookiebotLoader({ accountId }: Props) {
  useEffect(() => {
    function syncFromCookiebot() {
      const cb = window.Cookiebot;
      if (!cb) return;
      const next: Partial<ConsentState> = {
        preferences: !!cb.consent.preferences,
        statistics: !!cb.consent.statistics,
        marketing: !!cb.consent.marketing,
        // Map embeds → marketing for Cookiebot's category model (embeds isn't
        // a standard Cookiebot category; choose the closest match per
        // Landmark's compliance review).
        embeds: !!cb.consent.marketing,
      };
      window.dispatchEvent(new CustomEvent("landmark:consent-changed", { detail: next }));
    }

    function openSettings() {
      window.Cookiebot?.renew();
    }

    window.addEventListener("CookiebotOnAccept", syncFromCookiebot);
    window.addEventListener("CookiebotOnDecline", syncFromCookiebot);
    window.addEventListener("landmark:open-cmp-settings", openSettings);
    // First-load sync in case the user already has a stored choice.
    syncFromCookiebot();

    return () => {
      window.removeEventListener("CookiebotOnAccept", syncFromCookiebot);
      window.removeEventListener("CookiebotOnDecline", syncFromCookiebot);
      window.removeEventListener("landmark:open-cmp-settings", openSettings);
    };
  }, [accountId]);

  return (
    <Script
      id="Cookiebot"
      src="https://consent.cookiebot.com/uc.js"
      data-cbid={accountId}
      data-blockingmode="auto"
      strategy="beforeInteractive"
    />
  );
}
