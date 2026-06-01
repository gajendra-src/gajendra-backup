"use client";

// "Check out our Course Schedule" — dismissible strip at the top of <main>.
// Live site has a similar bar promoting the upcoming-sessions schedule.
// Dismissal persists for 14 days via localStorage so re-prompting is friendly.

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "LANDMARK_SCHEDULE_STRIP_DISMISSED_AT";
const DISMISSAL_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days

function isDismissed(): boolean {
  if (typeof localStorage === "undefined") return false;
  const ts = localStorage.getItem(STORAGE_KEY);
  if (!ts) return false;
  const n = Number(ts);
  if (!Number.isFinite(n)) return false;
  return Date.now() - n < DISMISSAL_TTL_MS;
}

export function ScheduleStrip({ href = "/ec/schedules" }: { href?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isDismissed()) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="bg-brand-cream border-b border-brand-stone">
      <div className="max-w-6xl mx-auto px-6 py-2.5 flex items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-3 text-brand-navy">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="text-brand-gold shrink-0">
            <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-.25 9a1 1 0 100-2 1 1 0 000 2zm5 0a1 1 0 100-2 1 1 0 000 2zm5 0a1 1 0 100-2 1 1 0 000 2zm-10 4a1 1 0 100-2 1 1 0 000 2zm5 0a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          <span>
            <Link href={href} className="font-bold hover:text-brand-gold transition-colors">
              Check out our Course Schedule
            </Link>{" "}
            <span className="text-brand-muted hidden sm:inline">— upcoming sessions and registration</span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            try {
              localStorage.setItem(STORAGE_KEY, String(Date.now()));
            } catch {
              // ignore storage write failures (private mode, quota, etc.)
            }
            setVisible(false);
          }}
          aria-label="Dismiss schedule banner"
          className="shrink-0 text-brand-muted hover:text-brand-navy transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M4.28 3.22a.75.75 0 00-1.06 1.06L8.94 10l-5.72 5.72a.75.75 0 101.06 1.06L10 11.06l5.72 5.72a.75.75 0 101.06-1.06L11.06 10l5.72-5.72a.75.75 0 00-1.06-1.06L10 8.94 4.28 3.22z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}
