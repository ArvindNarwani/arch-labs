import { createClient } from "@supabase/supabase-js";
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const url = process.env.SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
const admin = createClient(url, service, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const email = `e2e-team-${Date.now()}@arch-labs.test`;
const password = `Test-${Math.random().toString(36).slice(2)}-Pass123!`;
const filePath = path.join(process.cwd(), "e2e-team-report.txt");

const { data: created } = await admin.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
});
const userId = created.user.id;
await admin.from("profiles").insert({
  id: userId,
  email,
  name: "E2E Team",
  role: "team_member",
  status: "active",
});

fs.writeFileSync(filePath, "team report content", "utf8");

const results = [];
const check = (name, ok) => results.push([name, Boolean(ok)]);
let browser;
let reportId;
let storagePath;

try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const base = "http://localhost:3000";

  await page.goto(`${base}/portal/login`, { waitUntil: "domcontentloaded" });
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');
  await page.waitForURL((u) => u.pathname === "/portal", { timeout: 25000 });

  const dashboard = await page.locator("body").innerText();
  check("team member does not see Inquiries nav", !dashboard.includes("Inquiries"));
  check("team member does not see Users nav", !dashboard.includes("Users"));

  await page.goto(`${base}/portal/reports`, { waitUntil: "domcontentloaded" });
  await page.setInputFiles('input[type="file"]', filePath);
  await page.fill('input[name="title"]', "E2E Team Report");
  await page.click('button:has-text("Upload report")');
  await page.waitForSelector("text=Report uploaded", { timeout: 30000 });

  const body = await page.locator("body").innerText();
  check("team member sees their own uploaded report", body.includes("E2E Team Report"));
  check("team member has no review buttons", !body.includes("Approve"));

  const { data: row } = await admin
    .from("reports")
    .select("id,file_path")
    .eq("title", "E2E Team Report")
    .limit(1)
    .single();
  reportId = row?.id;
  storagePath = row?.file_path;
} finally {
  if (browser) await browser.close();
  fs.rmSync(filePath, { force: true });
  if (reportId) await admin.from("reports").delete().eq("id", reportId);
  if (storagePath) await admin.storage.from("reports").remove([storagePath]);
  await admin.from("profiles").delete().eq("id", userId);
  await admin.auth.admin.deleteUser(userId);
}

for (const [name, ok] of results) console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
const failed = results.filter(([, ok]) => !ok).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
