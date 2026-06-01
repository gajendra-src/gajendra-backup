"use client";

// CmpProvider: React context holding the current consent state.
// The vendor loader (Cookiebot / Usercentrics / in-house) is responsible for
// keeping this state in sync with the actual CMP. ConsentGate and any other
// embed-rendering component read from this context.

import { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_CONSENT_STATE,
  type ConsentCategory,
  type ConsentState,
} from "@/lib/consent";

type CmpContextValue = {
  state: ConsentState;
  hasGranted: (category: ConsentCategory) => boolean;
  // setState is exposed for vendor loaders to push CMP updates back in.
  // App code should NOT call this directly — use the vendor's openSettings()
  // API instead so the change goes through the CMP's audit log.
  _setState: (next: ConsentState) => void;
};

const CmpContext = createContext<CmpContextValue>({
  state: DEFAULT_CONSENT_STATE,
  hasGranted: (c) => DEFAULT_CONSENT_STATE[c],
  _setState: () => undefined,
});

export function CmpProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ConsentState>(DEFAULT_CONSENT_STATE);

  // Listen for the standard cmp-state-changed event the vendor loaders emit.
  useEffect(() => {
    function handler(ev: Event) {
      const detail = (ev as CustomEvent<Partial<ConsentState>>).detail;
      if (detail && typeof detail === "object") {
        setState((prev) => ({ ...prev, ...detail }));
      }
    }
    window.addEventListener("landmark:consent-changed", handler as EventListener);
    return () => window.removeEventListener("landmark:consent-changed", handler as EventListener);
  }, []);

  const value: CmpContextValue = {
    state,
    hasGranted: (c) => state[c],
    _setState: setState,
  };

  return <CmpContext.Provider value={value}>{children}</CmpContext.Provider>;
}

export function useConsent(): CmpContextValue {
  return useContext(CmpContext);
}

export function useHasConsent(category: ConsentCategory): boolean {
  return useConsent().hasGranted(category);
}
