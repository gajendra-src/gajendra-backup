// Lead-form data types shared between the client form, the API route, and
// the destination adapters. Keep this file free of runtime deps so adapters
// can import it without pulling in Strapi/Next code.

export type LeadFormFieldKey =
  // Common
  | "firstname"
  | "lastname"
  | "email"
  | "phone"
  | "country"
  | "message"
  | "interests"
  | "email_optin"
  // B2B
  | "title"
  | "company_name"
  | "company_industry"
  | "employee_count"
  | "expected_results"
  // Coaching
  | "timezone"
  | "preferred_contact_time"
  // General contact
  | "message_subject"
  | "preferred_method";

export type LeadDestinationKind =
  | "hubspot"
  | "activecampaign"
  | "marketo"
  | "webhook"
  | "in-house";

export type LeadFormConfig = {
  // From the Strapi lead-form-config entry (subset used at submit time)
  name: string; // e.g. "forum-info-request"
  recaptcha_version: "none" | "v2-checkbox" | "v3-invisible";
  submit_destination: LeadDestinationKind | "default-from-global";
  webhook_url?: string;
  submit_action_url_override?: string;
};

export type LeadSubmission = {
  form_id: string;
  locale: string;
  page_url: string;
  fields: Partial<Record<LeadFormFieldKey, unknown>>;
  recaptcha_token?: string;
  consent_granted: boolean;
  consent_text_version: string;
  consent_text_snapshot: string;
};

export type LeadDestinationResult = {
  ok: boolean;
  destination: string; // Resolved endpoint or vendor identifier
  error?: string;
  vendor_response?: unknown;
};
