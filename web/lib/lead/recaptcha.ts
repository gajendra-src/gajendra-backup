// Server-side reCAPTCHA verification.
// Per global-setting.recaptcha_v3_secret_key (server-side only, stored encrypted).

export type RecaptchaVerifyResult = {
  ok: boolean;
  score?: number;       // v3 only
  action?: string;      // v3 only
  hostname?: string;
  error_codes?: string[];
};

export async function verifyRecaptcha(
  token: string | undefined,
  version: "none" | "v2-checkbox" | "v3-invisible",
  secret: string | undefined,
  expectedAction?: string,
): Promise<RecaptchaVerifyResult> {
  if (version === "none") {
    return { ok: true };
  }
  if (!token) {
    return { ok: false, error_codes: ["missing-input-response"] };
  }
  if (!secret) {
    // Don't soft-fail in prod — but in Phase 1 scaffolding we let it through
    // with a warning so the rest of the pipeline can be exercised before the
    // secret lands in env.
    console.warn("[recaptcha] secret not configured — accepting token without verification");
    return { ok: true };
  }

  const body = new URLSearchParams({ secret, response: token });
  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!res.ok) {
    return { ok: false, error_codes: [`http-${res.status}`] };
  }

  const data = (await res.json()) as {
    success: boolean;
    score?: number;
    action?: string;
    hostname?: string;
    "error-codes"?: string[];
  };

  if (!data.success) {
    return { ok: false, error_codes: data["error-codes"] ?? ["unknown"] };
  }

  // v3-specific: require minimum score and (optionally) matching action
  if (version === "v3-invisible") {
    if ((data.score ?? 0) < 0.5) {
      return { ok: false, score: data.score, error_codes: ["low-score"] };
    }
    if (expectedAction && data.action && data.action !== expectedAction) {
      return { ok: false, error_codes: ["action-mismatch"] };
    }
  }

  return {
    ok: true,
    score: data.score,
    action: data.action,
    hostname: data.hostname,
  };
}
