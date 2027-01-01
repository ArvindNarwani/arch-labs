import { createClient } from "@supabase/supabase-js";
import { chromium } from "playwright";

const admin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } },
);

const portalEmail = process.env.PORTAL_TEST_EMAIL;
const portalPassword = process.env.PORTAL_TEST_PASSWORD;
if (!portalEmail || !portalPassword) {
  console.error("Missing PORTAL_TEST_EMAIL or PORTAL_TEST_PASSWORD.");
  process.exit(1);
}

const stamp = Date.now();
const title = `E2E Draft Preview ${stamp}`;
const { data: item, error } = await admin
  .from("content_items")
  .insert({
    type: "blog_post",
    slug: `e2e-draft-preview-${stamp}`,
    title,
    status: "draft",
    excerpt: "Draft excerpt for preview.",
    body: { sections: [{ title: "Draft section", body: ["Draft body text."] }] },
  })
  .select("id")
  .single();
if (error || !item) {
  console.log("FAIL insert draft:", error?.message);
  process.exit(1);
}

const results = [];
const check = (name, ok) => results.push([name, Boolean(ok)]);
let browser;

try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const base = "http://localhost:3000";

  await page.goto(`${base}/portal/login`, { waitUntil: "domcontentloaded" });
  await page.fill('input[name="email"]', portalEmail);
  await page.fill('input[name="password"]', portalPassword);
  await page.click('button[type="submit"]');
  await page.waitForURL((u) => u.pathname === "/portal", { timeout: 25000 });

  await page.goto(`${base}/portal/content/${item.id}/preview`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);
  const body = await page.locator("body").innerText();
  check("preview shows the draft title", body.includes(title));
  check("preview shows the draft body", body.includes("Draft body text."));
  check("preview is marked non-public", body.toLowerCase().includes("not visible to the public"));

  const publicRes = await page.request.get(`${base}/blog`);
  const publicHtml = await publicRes.text();
  check("draft is absent from the public blog", !publicHtml.includes(title));
} finally {
  if (browser) await browser.close();
  await admin.from("content_items").delete().eq("id", item.id);
}

for (const [name, ok] of results) console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
const failed = results.filter(([, ok]) => !ok).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
