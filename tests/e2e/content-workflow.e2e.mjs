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

const email = `e2e-flow-${Date.now()}@arch-labs.test`;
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

await admin.from("profiles").insert({
  id: userId,
  email,
  name: "E2E Flow",
  role: "admin",
  status: "active",
});

const { data: inquiry } = await admin
  .from("inquiries")
  .insert({
    name: "E2E Inquiry",
    email: "e2e@arch-labs.test",
    services: ["Web Development"],
    message: "End-to-end test inquiry.",
    status: "new",
  })
  .select("id")
  .single();

const results = [];
const check = (name, ok) => results.push([name, Boolean(ok)]);
let browser;
let contentId;

try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const base = "http://localhost:3000";

  await page.goto(`${base}/portal/login`, { waitUntil: "domcontentloaded" });
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');
  await page.waitForURL((u) => u.pathname === "/portal", { timeout: 25000 });

  // Create content.
  await page.goto(`${base}/portal/content/new`, { waitUntil: "domcontentloaded" });
  await page.fill('input[name="title"]', "E2E Post");
  await page.click('button:has-text("Create draft")');
  await page.waitForURL(/\/portal\/content\/[0-9a-f-]{36}/, { timeout: 25000 });
  contentId = new URL(page.url()).pathname.split("/").pop();

  // Save a version.
  await page.fill('textarea[name="excerpt"]', "An end-to-end test post.");
  await page.fill('textarea[name="body"]', "Body written by the E2E test.");
  await page.fill('input[name="seo_title"]', "E2E Post");
  await page.fill('input[name="seo_description"]', "End-to-end verification of the content workflow.");
  await page.click('button:has-text("Save version")');
  await page.waitForSelector("text=Saved as version 1", { timeout: 25000 });
  check("content saved as version 1", true);

  // Workflow.
  await page.click('button:has-text("Submit for review")');
  await page.waitForSelector("text=Status is now In review", { timeout: 25000 });
  check("submitted for review", true);

  await page.click('button:has-text("Approve")');
  await page.waitForSelector("text=Status is now Approved", { timeout: 25000 });
  check("approved by admin", true);

  await page.click('button:has-text("Publish")');
  await page.waitForSelector("text=Status is now Published", { timeout: 25000 });
  check("published by admin", true);

  const locked = await page.locator("text=Locked while published").count();
  check("published item is locked for editing", locked > 0);

  // History.
  await page.goto(`${base}/portal/content/${contentId}/history`, { waitUntil: "domcontentloaded" });
  const history = await page.locator("body").innerText();
  check("history shows the saved version", history.includes("v1") && history.includes("Restore"));

  // Inquiry update.
  await page.goto(`${base}/portal/inquiries`, { waitUntil: "domcontentloaded" });
  await page.click("summary:has-text('E2E Inquiry')");
  await page.selectOption('select[name="status"]', "qualified");
  await page.fill('input[name="notes"]', "Qualified in the E2E test.");
  await page.click('button:has-text("Save")');
  await page.waitForSelector("text=Inquiry updated", { timeout: 25000 });
  check("inquiry status updated", true);

  const { data: inquiryRow } = await admin
    .from("inquiries")
    .select("status,notes")
    .eq("id", inquiry.id)
    .single();
  check("inquiry persisted as qualified", inquiryRow?.status === "qualified");

  const { data: contentRow } = await admin
    .from("content_items")
    .select("status")
    .eq("id", contentId)
    .single();
  check("content persisted as published", contentRow?.status === "published");
} finally {
  if (browser) await browser.close();
  if (contentId) await admin.from("content_items").delete().eq("id", contentId);
  if (inquiry?.id) await admin.from("inquiries").delete().eq("id", inquiry.id);
  await admin.from("profiles").delete().eq("id", userId);
  await admin.auth.admin.deleteUser(userId);
}

for (const [name, ok] of results) console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
const failed = results.filter(([, ok]) => !ok).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
