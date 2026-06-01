// POST /api/lead — single lead-form submission endpoint.
//
// Flow:
//   1. Parse + validate body.
//   2. Fetch the lead-form-config from Strapi by name to get destination +
//      reCAPTCHA version.
//   3. Verify reCAPTCHA token (if required).
//   4. Resolve destination (lead-form-config OR global default).
//   5. Call the matching adapter to forward to the CRM/ESP.
//   6. Persist a consent-record to Strapi for DSGVO audit.
//   7. Return success or error.
//
// Vendor-neutral by design: adapters are stubs in Phase 1 (log + return
// success). Real HTTP integration lands once stakeholder Q1 picks a CRM.

import { NextRequest, NextResponse } from "next/server";
import { STRAPI_API } from "@/lib/strapi";
import { getAdapter, resolveDestination, type AdapterSecrets } from "@/lib/lead/adapters";
import { verifyRecaptcha } from "@/lib/lead/recaptcha";
import { writeConsentRecord, consentInputForLeadSubmission } from "@/lib/lead/consent-record";
import type { LeadFormConfig, LeadSubmission } from "@/lib/lead/types";

export const runtime = "nodejs"; // crypto.createHash needs Node, not Edge

function clientIp(req: NextRequest): string | undefined {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    undefined
  );
}

async function fetchLeadFormConfig(name: string): Promise<LeadFormConfig | null> {
  const url = `${STRAPI_API}/lead-form-configs?filters[name][$eq]=${encodeURIComponent(name)}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return null;
  const data = (await res.json()) as { data: LeadFormConfig[] };
  return data.data?.[0] ?? null;
}

async function fetchGlobalDefaults(): Promise<{
  lead_default_destination?: string;
  hubspot_portal_id?: string;
  activecampaign_account_url?: string;
  recaptcha_v3_secret_key?: string;
}> {
  const res = await fetch(`${STRAPI_API}/global-setting`, { cache: "no-store" });
  if (!res.ok) return {};
  const data = (await res.json()) as {
    data: {
      lead_default_destination?: string;
      hubspot_portal_id?: string;
      activecampaign_account_url?: string;
      recaptcha_v3_secret_key?: string;
    };
  };
  return data.data ?? {};
}

function validateSubmission(body: unknown): LeadSubmission | { error: string } {
  if (!body || typeof body !== "object") return { error: "invalid body" };
  const b = body as Record<string, unknown>;
  if (typeof b.form_id !== "string" || !b.form_id) return { error: "form_id required" };
  if (typeof b.locale !== "string" || !b.locale) return { error: "locale required" };
  if (typeof b.page_url !== "string") return { error: "page_url required" };
  if (typeof b.fields !== "object" || b.fields === null) return { error: "fields required" };
  if (typeof b.consent_granted !== "boolean") return { error: "consent_granted required" };
  if (!b.consent_granted) return { error: "consent not granted" };
  if (typeof b.consent_text_version !== "string") return { error: "consent_text_version required" };
  if (typeof b.consent_text_snapshot !== "string") return { error: "consent_text_snapshot required" };
  return {
    form_id: b.form_id,
    locale: b.locale,
    page_url: b.page_url,
    fields: b.fields as LeadSubmission["fields"],
    recaptcha_token: typeof b.recaptcha_token === "string" ? b.recaptcha_token : undefined,
    consent_granted: b.consent_granted,
    consent_text_version: b.consent_text_version,
    consent_text_snapshot: b.consent_text_snapshot,
  };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }

  const submission = validateSubmission(body);
  if ("error" in submission) {
    return NextResponse.json({ ok: false, error: submission.error }, { status: 400 });
  }

  const config = await fetchLeadFormConfig(submission.form_id);
  if (!config) {
    return NextResponse.json(
      { ok: false, error: `no lead-form-config named "${submission.form_id}"` },
      { status: 404 },
    );
  }

  const globals = await fetchGlobalDefaults();

  // reCAPTCHA verification
  const recaptcha = await verifyRecaptcha(
    submission.recaptcha_token,
    config.recaptcha_version,
    globals.recaptcha_v3_secret_key,
    config.name,
  );
  if (!recaptcha.ok) {
    return NextResponse.json(
      { ok: false, error: "recaptcha failed", details: recaptcha.error_codes },
      { status: 400 },
    );
  }

  // Forward to destination
  const destinationKind = resolveDestination(
    config,
    (globals.lead_default_destination as "hubspot" | "activecampaign" | "webhook" | "in-house" | undefined) ?? "in-house",
  );
  const adapter = getAdapter(destinationKind);
  const secrets: AdapterSecrets = {
    hubspot_portal_id: globals.hubspot_portal_id,
    activecampaign_account_url: globals.activecampaign_account_url,
    // Secrets like HubSpot/AC API tokens and form ID maps live in env vars
    // wired in once Q1 lands. Phase 1 stub doesn't need them.
  };

  let result;
  try {
    result = await adapter.send(submission, config, secrets);
  } catch (err) {
    console.error("[/api/lead] adapter error", err);
    result = { ok: false, destination: destinationKind, error: String(err) };
  }

  // Always write a consent record, even if forwarding failed (DSGVO audit
  // record exists regardless of downstream success).
  try {
    await writeConsentRecord(
      consentInputForLeadSubmission(
        submission,
        result.destination,
        result.ok,
        clientIp(req),
        req.headers.get("user-agent") ?? undefined,
      ),
    );
  } catch (err) {
    console.error("[/api/lead] consent-record persistence failed", err);
    // Continue — don't block the user response on audit-log failure.
  }

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error ?? "forwarding failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, destination: result.destination });
}

// Block other methods explicitly
export async function GET() {
  return NextResponse.json({ ok: false, error: "method not allowed" }, { status: 405 });
}
