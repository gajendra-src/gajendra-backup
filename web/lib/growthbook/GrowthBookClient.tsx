"use client";

import { useEffect, useMemo } from "react";
import { GrowthBook, GrowthBookProvider } from "@growthbook/growthbook-react";

export function GrowthBookClient({
  apiHost,
  clientKey,
  children,
}: {
  apiHost: string;
  clientKey: string;
  children: React.ReactNode;
}) {
  const gb = useMemo(() => {
    if (!apiHost || !clientKey) return null;
    return new GrowthBook({
      apiHost,
      clientKey,
      enableDevMode: true,
      subscribeToChanges: true,
      trackingCallback: (experiment, result) => {
        if (typeof window !== "undefined") {
          // eslint-disable-next-line no-console
          console.log("[GrowthBook] experiment viewed", experiment.key, "=>", result.variationId, result.value);
        }
      },
    });
  }, [apiHost, clientKey]);

  useEffect(() => {
    if (!gb) return;
    gb.setAttributes({ id: getOrCreateAnonId() });
    gb.init({ streaming: true });
  }, [gb]);

  if (!gb) return <>{children}</>;
  return <GrowthBookProvider growthbook={gb}>{children}</GrowthBookProvider>;
}

function getOrCreateAnonId(): string {
  if (typeof window === "undefined") return "ssr";
  const KEY = "landmark_anon_id";
  let id = window.localStorage.getItem(KEY);
  if (!id) {
    id = (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)) as string;
    window.localStorage.setItem(KEY, id);
  }
  return id;
}
