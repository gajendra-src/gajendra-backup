"use client";

// Plain in-house cookie banner shown when no third-party CMP vendor is
// configured (global-setting.consent_vendor = "none" or "in-house").
//
// On accept, sets a long-lived cookie and emits the
// `landmark:consent-changed` event so CmpProvider picks up the new state
// (we grant statistics + marketing + embeds since this is a basic
// I-Accept banner — granular categories require a real CMP).

import { useEffect, useState } from "react";

const COOKIE_NAME = "LANDMARK_CONSENT_ACCEPTED";
const COOKIE_MAX_AGE_DAYS = 180;

function hasAccepted(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some((c) => c.trim().startsWith(`${COOKIE_NAME}=`));
}

function setAccepted() {
  const days = COOKIE_MAX_AGE_DAYS;
  const expires = new Date(Date.now() + days * 86400 * 1000).toUTCString();
  document.cookie = `${COOKIE_NAME}=1; expires=${expires}; path=/; SameSite=Lax`;
}

export function InHouseCookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasAccepted()) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 inset-x-0 z-50 bg-brand-navy text-white shadow-2xl"
    >
      <div className="mx-auto max-w-5xl px-6 py-5 flex flex-col md:flex-row items-start md:items-center gap-4">
        <p className="text-sm leading-relaxed text-white/90 flex-1">
          We value your privacy. We use cookies to provide necessary website
          functionality, enhance your browsing experience, analyze site usage,
          and serve more personalized content or ads. By clicking{" "}
          <span className="font-bold">I Accept</span>, you consent to our use of
          cookies. You can manage your preferences in our{" "}
          <a href="/privacypolicy" className="underline hover:text-brand-gold">
            Privacy Policy
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setAccepted();
            window.dispatchEvent(
              new CustomEvent("landmark:consent-changed", {
                detail: { statistics: true, marketing: true, embeds: true, preferences: true },
              }),
            );
            setVisible(false);
          }}
          className="shrink-0 bg-brand-gold hover:bg-brand-gold-dark transition-colors text-white font-bold uppercase tracking-wide px-8 py-3 text-sm"
        >
          I Accept
        </button>
      </div>
    </div>
  );
}
