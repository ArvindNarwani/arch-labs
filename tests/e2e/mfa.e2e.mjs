import { createClient } from "@supabase/supabase-js";
import { chromium } from "playwright";
import crypto from "node:crypto";

function base32Decode(input) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const clean = input.replace(/=+$/, "").toUpperCase().replace(/\s/g, "");
  let bits = 0;
  let value = 0;
  const out = [];
  for (const char of clean) {
    const idx = alphabet.indexOf(char);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

function totp(secret, step = 30) {
  const key = base32Decode(secret);
  const counter = Math.floor(Date.now() / 1000 / step);
  const buf = Buffer.alloc(8);
  buf.writeUInt32BE(Math.floor(counter / 2 ** 32), 0);
  buf.writeUInt32BE(counter >>> 0, 4);
  const hmac = crypto.createHmac("sha1", key).update(buf).digest();
  const offset = hmac[hmac.length - 1] & 0xf;
  const code =
    (((hmac[offset] & 0x7f) << 24) |
      (hmac[offset + 1] << 16) |
      (hmac[offset + 2] << 8) |
      hmac[offset + 3]) %
    1e6;
  return String(code).padStart(6, "0");
}

const admin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { autoRefreshToken: false, persistSession: false } },
);

const email = `e2e-mfa-${Date.now()}@arch-labs.test`;
const password = `Test-${Math.random().toString(36).slice(2)}-Pass123!`;
const newPassword = `New-${Math.random().toString(36).slice(2)}-Pass456!`;

const { data: created } = await admin.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
});
const userId = created.user.id;
await admin.from("profiles").insert({
  id: userId,
  email,
  name: "E2E MFA",
  role: "admin",
  status: "active",
});

const results = [];
const check = (name, ok) => results.push([name, Boolean(ok)]);
let browser;

try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(90000);
  page.setDefaultNavigationTimeout(90000);
  const base = process.env.BASE_URL ?? "http://localhost:3000";

  async function login(pass) {
    await page.goto(`${base}/portal/login`, { waitUntil: "domcontentloaded" });
    await page.fill('input[name="email"]', email);
    await page.fill('input[name="password"]', pass);
    await page.click('button[type="submit"]');
  }

  // 1. Admin without 2FA is forced to enroll.
  await login(password);
  await page.waitForURL((u) => u.pathname === "/portal/security", { timeout: 60000 });
  check("admin without 2FA is sent to security", page.url().includes("required=1"));

  // 2. Enroll and verify.
  await page.click('button:has-text("Set up authenticator app")');
  await page.waitForSelector('[data-testid="mfa-secret"]', { timeout: 60000 });
  const secret = (await page.locator('[data-testid="mfa-secret"]').innerText()).trim();
  check("enrollment shows a secret", secret.length >= 16);
  await page.fill('input[name="code"]', totp(secret));
  await page.click('button:has-text("Verify & enable")');
  await page.waitForURL(
    (u) => u.pathname === "/portal/security" && u.search.includes("ok="),
    { timeout: 60000 },
  );
  check("2FA enabled", page.url().includes("ok="));

  // 3. Portal is reachable at aal2 (complete the challenge if the redirect asks).
  await page.waitForTimeout(4000);
  await page.goto(`${base}/portal`, { waitUntil: "commit" }).catch(() => {});
  await page.waitForTimeout(2500);
  if (page.url().includes("/portal/mfa")) {
    await page.fill('input[name="code"]', totp(secret));
    await page.click('button:has-text("Verify")');
    await page.waitForURL((u) => u.pathname === "/portal", { timeout: 60000 });
  }
  check("portal reachable after enrollment", new URL(page.url()).pathname === "/portal");

  // 4. Sign out, then the next login must challenge.
  await page.click('button:has-text("Sign out")');
  await page.waitForURL((u) => u.pathname === "/portal/login", { timeout: 60000 });

  await login(password);
  await page.waitForURL((u) => u.pathname === "/portal/mfa", { timeout: 60000 });
  check("next login asks for the MFA code", true);
  await page.fill('input[name="code"]', totp(secret));
  await page.click('button:has-text("Verify")');
  await page.waitForURL((u) => u.pathname === "/portal", { timeout: 60000 });
  check("MFA challenge accepted", true);

  // 5. Change password.
  await page.goto(`${base}/portal/security`, { waitUntil: "domcontentloaded" });
  if (await page.locator('input[name="current"]').count()) {
    await page.fill('input[name="current"]', password);
  }
  await page.fill('input[name="next"]', newPassword);
  await page.fill('input[name="confirm"]', newPassword);
  await page.click('button:has-text("Update password")');
  await page.waitForURL((u) => u.pathname === "/portal/security" && u.search.includes("ok="), { timeout: 60000 });
  check("password changed", true);

  // 6. New password works and still requires MFA.
  await page.click('button:has-text("Sign out")');
  await page.waitForURL((u) => u.pathname === "/portal/login", { timeout: 60000 });
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', newPassword);
  await page.click('button[type="submit"]');
  await page.waitForURL((u) => u.pathname === "/portal/mfa", { timeout: 60000 });
  check("new password accepted, MFA still required", true);
} finally {
  if (browser) await browser.close();
  await admin.from("profiles").delete().eq("id", userId);
  await admin.auth.admin.deleteUser(userId);
}

for (const [name, ok] of results) console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
const failed = results.filter(([, ok]) => !ok).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
