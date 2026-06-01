// Lead-destination adapter pattern. Each adapter knows how to forward a
// submission to one CRM/ESP. Adapters are vendor-neutral stubs in Phase 1 —
// they log the payload and return success so the rest of the pipeline
// (consent record, ISR revalidation, etc.) can be tested end-to-end. Real
// HTTP integration goes in once stakeholder Q1 picks the destination.

import type {
  LeadDestinationKind,
  LeadDestinationResult,
  LeadFormConfig,
  LeadSubmission,
} from "./types";

export interface LeadDestinationAdapter {
  readonly kind: LeadDestinationKind;
  send(submission: LeadSubmission, config: LeadFormConfig, secrets: AdapterSecrets): Promise<LeadDestinationResult>;
}

export type AdapterSecrets = {
  hubspot_portal_id?: string;
  hubspot_form_id_map?: Record<string, string>; // form_id → HubSpot form GUID
  activecampaign_account_url?: string;
  activecampaign_api_token?: string;
  activecampaign_form_id_map?: Record<string, string>; // form_id → AC form ID
  marketo_endpoint?: string;
  marketo_munchkin_id?: string;
};

// -------- HubSpot --------

class HubSpotAdapter implements LeadDestinationAdapter {
  readonly kind = "hubspot" as const;

  async send(
    submission: LeadSubmission,
    _config: LeadFormConfig,
    secrets: AdapterSecrets,
  ): Promise<LeadDestinationResult> {
    const portalId = secrets.hubspot_portal_id;
    const formId = secrets.hubspot_form_id_map?.[submission.form_id];

    if (!portalId || !formId) {
      console.warn("[hubspot] missing portalId or formId — stub forwarding");
      return { ok: true, destination: "hubspot:stub" };
    }

    // Real call would POST to https://api.hsforms.com/submissions/v3/integration/submit/{portalId}/{formId}
    // with { fields: [{name, value}, ...], context: { pageUri, hutk } }
    // Phase 1: no live call.
    console.info("[hubspot] would submit to", { portalId, formId, fields: Object.keys(submission.fields) });
    return { ok: true, destination: `hubspot:${portalId}/${formId}` };
  }
}

// -------- ActiveCampaign --------

class ActiveCampaignAdapter implements LeadDestinationAdapter {
  readonly kind = "activecampaign" as const;

  async send(
    submission: LeadSubmission,
    config: LeadFormConfig,
    secrets: AdapterSecrets,
  ): Promise<LeadDestinationResult> {
    const accountUrl = secrets.activecampaign_account_url ?? "landmarkworldwide.activehosted.com";
    const formId = secrets.activecampaign_form_id_map?.[submission.form_id];

    if (config.submit_action_url_override) {
      // Direct legacy endpoint (e.g. the existing AC proc.php URL).
      console.info("[activecampaign] would POST to", config.submit_action_url_override);
      return { ok: true, destination: `activecampaign:${config.submit_action_url_override}` };
    }

    if (!formId) {
      console.warn("[activecampaign] no form mapping for", submission.form_id, "— stub forwarding");
      return { ok: true, destination: `activecampaign:${accountUrl}` };
    }

    console.info("[activecampaign] would submit", { accountUrl, formId, fields: Object.keys(submission.fields) });
    return { ok: true, destination: `activecampaign:${accountUrl}/${formId}` };
  }
}

// -------- Webhook --------

class WebhookAdapter implements LeadDestinationAdapter {
  readonly kind = "webhook" as const;

  async send(
    submission: LeadSubmission,
    config: LeadFormConfig,
    _secrets: AdapterSecrets,
  ): Promise<LeadDestinationResult> {
    const url = config.webhook_url;
    if (!url) {
      return { ok: false, destination: "webhook:missing-url", error: "webhook_url not configured on lead-form-config" };
    }
    console.info("[webhook] would POST to", url);
    return { ok: true, destination: `webhook:${url}` };
  }
}

// -------- In-house (no external forwarding — Strapi-only) --------

class InHouseAdapter implements LeadDestinationAdapter {
  readonly kind = "in-house" as const;

  async send(_submission: LeadSubmission, _config: LeadFormConfig): Promise<LeadDestinationResult> {
    // Consent record + lead entry already get written by the API route's
    // post-submit hooks. Nothing else to forward.
    return { ok: true, destination: "in-house:strapi" };
  }
}

// -------- Marketo (stub for completeness — not in Q1 shortlist) --------

class MarketoAdapter implements LeadDestinationAdapter {
  readonly kind = "marketo" as const;

  async send(_submission: LeadSubmission, _config: LeadFormConfig, secrets: AdapterSecrets): Promise<LeadDestinationResult> {
    console.info("[marketo] stub", { munchkinId: secrets.marketo_munchkin_id });
    return { ok: true, destination: "marketo:stub" };
  }
}

// -------- Registry --------

const ADAPTERS: Record<LeadDestinationKind, LeadDestinationAdapter> = {
  hubspot: new HubSpotAdapter(),
  activecampaign: new ActiveCampaignAdapter(),
  marketo: new MarketoAdapter(),
  webhook: new WebhookAdapter(),
  "in-house": new InHouseAdapter(),
};

export function getAdapter(kind: LeadDestinationKind): LeadDestinationAdapter {
  return ADAPTERS[kind];
}

export function resolveDestination(
  config: LeadFormConfig,
  globalDefault?: LeadDestinationKind,
): LeadDestinationKind {
  if (config.submit_destination === "default-from-global") {
    return globalDefault ?? "in-house";
  }
  return config.submit_destination;
}
