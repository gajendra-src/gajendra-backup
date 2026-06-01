"use client";

// Wraps any third-party embed (iframe, script, tracker). Renders a
// consent-prompt placeholder until the user grants the required category.
//
// Usage:
//   <ConsentGate category="embeds" vendorLabel="Vimeo">
//     <iframe src="https://player.vimeo.com/..." />
//   </ConsentGate>

import { useHasConsent } from "./CmpProvider";
import type { ConsentCategory } from "@/lib/consent";

type Props = {
  category: ConsentCategory;
  vendorLabel: string; // shown in placeholder text, e.g. "Vimeo", "Datadog RUM"
  children: React.ReactNode;
  placeholderClassName?: string;
};

export function ConsentGate({ category, vendorLabel, children, placeholderClassName }: Props) {
  const granted = useHasConsent(category);

  if (granted) return <>{children}</>;

  return (
    <div
      className={
        placeholderClassName ??
        "bg-brand-cream border border-brand-stone p-8 text-center text-sm text-brand-muted"
      }
    >
      <p className="font-bold text-brand-navy mb-2">{vendorLabel} requires your consent</p>
      <p className="mb-4">
        We need your consent to load content from {vendorLabel}. Adjust your cookie preferences to
        enable embedded content.
      </p>
      <button
        type="button"
        onClick={() => {
          // Vendor loaders listen for this and open their own settings UI
          window.dispatchEvent(new CustomEvent("landmark:open-cmp-settings"));
        }}
        className="inline-block text-sm font-bold text-brand-navy border-b-2 border-brand-gold pb-1 hover:text-brand-gold"
      >
        Manage cookie preferences →
      </button>
    </div>
  );
}
