import { createClient } from "@supabase/supabase-js";
import { chromium } from "playwright";

const url = process.env.SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !service) {
  console.log("FAIL missing Supabase env");
  process.exit(1);
}

const admin = createClient(url, service, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const email = `e2e-admin-${Date.now()}@arch-labs.test`;
const password = `Test-${Math.random().toString(36).slice(2)}-Pass123!`;

const { data: created, error: createError } = await admin.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
});
if (createError || !created.user) {
  console.log("FAIL create user:", createError?.message);
  process.exit(1);
}
const userId = created.user.id;

const { error: profileError } = await admin.from("profiles").insert({
  id: userId,
  email,
  name: "E2E Admin",
  role: "admin",
  status: "active",
});
if (profileError) {
  console.log("FAIL create profile:", profileError.message);
  await admin.auth.admin.deleteUser(userId);
  process.exit(1);
}

const results = [];
const check = (name, ok) => results.push([name, Boolean(ok)]);
let browser;

try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const base = "http://localhost:3000";

  await page.goto(`${base}/portal`, { waitUntil: "domcontentloaded" });
  check("protected route redirects to login", page.url().includes("/portal/login"));

  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', "definitely-wrong");
  await page.click('button[type="submit"]');
  await page.waitForLoadState("domcontentloaded");
  await page.waitForTimeout(600);
  check(
    "wrong password rejected",
    page.url().includes("error=") || (await page.locator('[role="alert"]').count()) > 0,
  );

  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');
  await page
    .waitForURL((u) => u.pathname === "/portal", { timeout: 25000 })
    .catch(() => {});
  await page.waitForTimeout(800);

  const body = await page.locator("body").innerText();
  check("login lands on dashboard", new URL(page.url()).pathname === "/portal");
  check("dashboard shows role", body.includes("Admin"));
  check("inquiries nav visible for admin", body.includes("Inquiries"));
  check("dashboard greets user", body.includes("Welcome back"));

  await page.click('button:has-text("Sign out")');
  const signedOut = await page
    .waitForURL((u) => u.pathname === "/portal/login", { timeout: 20000 })
    .then(() => true)
    .catch(() => false);
  check("sign out returns to login", signedOut);
} finally {
  if (browser) await browser.close();
  await admin.from("profiles").delete().eq("id", userId);
  await admin.auth.admin.deleteUser(userId);
}

for (const [name, ok] of results) console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
const failed = results.filter(([, ok]) => !ok).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
