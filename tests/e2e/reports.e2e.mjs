import { createClient } from "@supabase/supabase-js";
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const url = process.env.SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !service) {
  console.log("FAIL missing Supabase env");
  process.exit(1);
}

const admin = createClient(url, service, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const email = `e2e-report-${Date.now()}@arch-labs.test`;
const password = `Test-${Math.random().toString(36).slice(2)}-Pass123!`;
const filePath = path.join(process.cwd(), "e2e-report.txt");
const fileContent = `E2E report content ${Date.now()}`;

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
  name: "E2E Report",
  role: "admin",
  status: "active",
});

fs.writeFileSync(filePath, fileContent, "utf8");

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

  await page.goto(`${base}/portal/reports`, { waitUntil: "domcontentloaded" });
  await page.setInputFiles('input[type="file"]', filePath);
  await page.fill('input[name="title"]', "E2E Report");
  await page.selectOption('select[name="type"]', "seo");
  await page.click('button:has-text("Upload report")');
  await page.waitForSelector("text=Report uploaded", { timeout: 30000 });
  check("report uploaded", true);

  const { data: row } = await admin
    .from("reports")
    .select("id,file_path,status")
    .eq("title", "E2E Report")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();
  reportId = row?.id;
  storagePath = row?.file_path;
  check("report stored in database", Boolean(reportId) && row?.status === "submitted");
  check("file stored in private bucket", Boolean(storagePath));

  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 20000 }),
    page.locator("li", { hasText: "E2E Report" }).locator('button:has-text("Download")').click(),
  ]);
  check("download uses a signed Supabase URL", download.url().includes("supabase.co/storage"));
  const downloaded = fs.readFileSync(await download.path(), "utf8");
  check("downloaded file matches upload", downloaded.includes("E2E report content"));

  await page.locator("li", { hasText: "E2E Report" }).locator('button:has-text("Approve")').click();
  await page.waitForSelector("text=Review saved", { timeout: 25000 });
  check("report approved", true);

  const { data: final } = await admin
    .from("reports")
    .select("status,reviewer_id")
    .eq("id", reportId)
    .single();
  check("approval persisted", final?.status === "approved" && final?.reviewer_id === userId);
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
