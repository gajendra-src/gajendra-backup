// Vendor switch: renders the right CMP loader based on global-settings.
// Server component — picks the loader, passes account ID to the (client)
// vendor-specific loader. CmpProvider must wrap this in the layout tree.

import type { ConsentVendorConfig } from "@/lib/consent";
import { CookiebotLoader } from "./CookiebotLoader";
import { UsercentricsLoader } from "./UsercentricsLoader";
import { InHouseCookieBanner } from "./InHouseCookieBanner";

export function ConsentLoader({ config }: { config: ConsentVendorConfig }) {
  switch (config.vendor) {
    case "cookiebot":
      return config.account_id ? <CookiebotLoader accountId={config.account_id} /> : null;
    case "usercentrics":
      return config.account_id ? <UsercentricsLoader accountId={config.account_id} /> : null;
    case "in-house":
    case "none":
    default:
      // Default to the in-house banner so visitors always see consent UI,
      // even before stakeholder Q2 selects a CMP vendor.
      return <InHouseCookieBanner />;
  }
}
