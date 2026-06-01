// Persist a DSGVO consent record to the Strapi consent-record collection.
// Append-only — entries are never edited or deleted after creation.

import { createHash } from "node:crypto";
import { STRAPI_API } from "../strapi";
import type { LeadSubmission } from "./types";

export type ConsentRecordKind =
  | "form-submission"
  | "cookie-consent-grant"
  | "cookie-consent-revoke"
  | "cookie-consent-change";

export type ConsentRecordInput = {
  kind: ConsentRecordKind;
  locale: string;
  consent_text_version: string;
  consent_text_snapshot: string;
  recipient_endpoint: string;
  forwarded_successfully?: boolean;
  // Form-submission only
  form_id?: string;
  fields_submitted_keys?: string[];
  // Context
  ip?: string;
  user_agent?: string;
  page_url?: string;
};

function hashIp(ip: string | undefined): string {
  if (!ip) return "unknown";
  return createHash("sha256").update(ip).digest("hex");
}

function userAgentFamily(ua: string | undefined): string {
  if (!ua) return "unknown";
  if (/firefox/i.test(ua)) return "Firefox";
  if (/edg\//i.test(ua)) return "Edge";
  if (/chrome/i.test(ua) && !/edg\//i.test(ua)) return "Chrome";
  if (/safari/i.test(ua) && !/chrome/i.test(ua)) return "Safari";
  if (/opr\/|opera/i.test(ua)) return "Opera";
  return "Other";
}

export async function writeConsentRecord(input: ConsentRecordInput, strapiToken?: string): Promise<void> {
  const payload = {
    data: {
      captured_at: new Date().toISOString(),
      kind: input.kind,
      ip_hash: hashIp(input.ip),
      locale: input.locale,
      form_id: input.form_id,
      consent_text_version: input.consent_text_version,
      consent_text_snapshot: input.consent_text_snapshot,
      fields_submitted_keys: input.fields_submitted_keys,
      recipient_endpoint: input.recipient_endpoint,
      forwarded_successfully: input.forwarded_successfully ?? true,
      user_agent_family: userAgentFamily(input.user_agent),
      page_url: input.page_url,
    },
  };

  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (strapiToken) headers["Authorization"] = `Bearer ${strapiToken}`;

  const res = await fetch(`${STRAPI_API}/consent-records`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("[consent-record] Strapi write failed", res.status, text);
    throw new Error(`consent-record write failed: ${res.status}`);
  }
}

export function consentInputForLeadSubmission(
  submission: LeadSubmission,
  resolvedEndpoint: string,
  forwarded: boolean,
  ip: string | undefined,
  userAgent: string | undefined,
): ConsentRecordInput {
  return {
    kind: "form-submission",
    locale: submission.locale,
    form_id: submission.form_id,
    fields_submitted_keys: Object.keys(submission.fields),
    consent_text_version: submission.consent_text_version,
    consent_text_snapshot: submission.consent_text_snapshot,
    recipient_endpoint: resolvedEndpoint,
    forwarded_successfully: forwarded,
    ip,
    user_agent: userAgent,
    page_url: submission.page_url,
  };
}
