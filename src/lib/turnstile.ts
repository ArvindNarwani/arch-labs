const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function isTurnstileConfigured(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

/**
 * Verify a Cloudflare Turnstile response token on the server.
 *
 * When TURNSTILE_SECRET_KEY is unset, verification is skipped so forms keep
 * working before keys are provisioned. Once the secret is set, a missing or
 * invalid token fails closed (returns false).
 */
export async function verifyTurnstileToken(
  token: unknown,
  remoteip?: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token.trim()) return false;

  try {
    const body = new URLSearchParams({ secret, response: token.trim() });
    if (remoteip) body.set("remoteip", remoteip);

    const response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });
    if (!response.ok) return false;

    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
