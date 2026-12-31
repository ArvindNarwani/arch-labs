import assert from "node:assert/strict";
import test from "node:test";
import { isTurnstileConfigured, verifyTurnstileToken } from "./turnstile.ts";

const originalSecret = process.env.TURNSTILE_SECRET_KEY;
const originalFetch = globalThis.fetch;

function stubFetch(impl: typeof globalThis.fetch) {
  globalThis.fetch = impl;
}

test.afterEach(() => {
  if (originalSecret === undefined) delete process.env.TURNSTILE_SECRET_KEY;
  else process.env.TURNSTILE_SECRET_KEY = originalSecret;
  globalThis.fetch = originalFetch;
});

test("skips verification when the secret is not configured", async () => {
  delete process.env.TURNSTILE_SECRET_KEY;
  assert.equal(isTurnstileConfigured(), false);
  stubFetch(async () => {
    throw new Error("should not be called");
  });
  assert.equal(await verifyTurnstileToken(undefined), true);
});

test("rejects a missing or empty token when configured", async () => {
  process.env.TURNSTILE_SECRET_KEY = "test-secret";
  assert.equal(isTurnstileConfigured(), true);
  stubFetch(async () => {
    throw new Error("should not be called");
  });
  assert.equal(await verifyTurnstileToken(undefined), false);
  assert.equal(await verifyTurnstileToken("   "), false);
  assert.equal(await verifyTurnstileToken(123), false);
});

test("posts the token and secret to siteverify and accepts success", async () => {
  process.env.TURNSTILE_SECRET_KEY = "test-secret";
  let seen: URLSearchParams | null = null;
  stubFetch(async (input, init) => {
    assert.equal(String(input), "https://challenges.cloudflare.com/turnstile/v0/siteverify");
    assert.equal(init?.method, "POST");
    seen = new URLSearchParams(String(init?.body));
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  });
  assert.equal(await verifyTurnstileToken("  valid-token  ", "1.2.3.4"), true);
  assert.equal(seen?.get("secret"), "test-secret");
  assert.equal(seen?.get("response"), "valid-token");
  assert.equal(seen?.get("remoteip"), "1.2.3.4");
});

test("fails closed on denial, HTTP error, or network error", async () => {
  process.env.TURNSTILE_SECRET_KEY = "test-secret";
  stubFetch(async () => new Response(JSON.stringify({ success: false }), { status: 200 }));
  assert.equal(await verifyTurnstileToken("bad-token"), false);

  stubFetch(async () => new Response("error", { status: 503 }));
  assert.equal(await verifyTurnstileToken("some-token"), false);

  stubFetch(async () => {
    throw new Error("network down");
  });
  assert.equal(await verifyTurnstileToken("some-token"), false);
});
