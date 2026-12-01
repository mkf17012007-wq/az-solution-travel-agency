type TurnstileVerifyResponse = {
  success?: boolean;
  action?: string;
  hostname?: string;
};

/**
 * Verifies a Cloudflare Turnstile token when TURNSTILE_SECRET is configured.
 * Fails closed whenever Turnstile is enabled and verification or hostname fails.
 */
export async function verifyTurnstileToken(params: {
  token: unknown;
  expectedAction: string;
  remoteIp?: string;
}): Promise<{ ok: boolean; skipped?: boolean }> {
  const secret = process.env.TURNSTILE_SECRET?.trim();
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return { ok: false };
    }
    return { ok: true, skipped: true };
  }

  const expectedHostnames = new Set(
    (process.env.TURNSTILE_HOSTNAMES ?? "")
      .split(",")
      .map((hostname) => hostname.trim())
      .filter(Boolean)
  );

  if (
    typeof params.token !== "string" ||
    params.token.length === 0 ||
    params.token.length > 2048 ||
    expectedHostnames.size === 0
  ) {
    return { ok: false };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: params.token
    });
    if (params.remoteIp && params.remoteIp !== "unknown") {
      body.set("remoteip", params.remoteIp);
    }

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(10_000),
        body
      }
    );

    if (!response.ok) {
      return { ok: false };
    }

    const result = (await response.json()) as TurnstileVerifyResponse;
    if (
      result.success !== true ||
      result.action !== params.expectedAction ||
      !result.hostname ||
      !expectedHostnames.has(result.hostname)
    ) {
      return { ok: false };
    }

    return { ok: true };
  } catch {
    return { ok: false };
  }
}
