import { createClient } from "@supabase/supabase-js";
import { chromium } from "playwright";

const admin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { autoRefreshToken: false, persistSession: false } },
);

const stamp = Date.now();
const adminEmail = `e2e-users-${stamp}@arch-labs.test`;
const adminPass = `Test-${Math.random().toString(36).slice(2)}-Pass123!`;
const personEmail = `e2e-person-${stamp}@arch-labs.test`;
const personPass = "Temp-Password-12345!";

const { data: adminUser } = await admin.auth.admin.createUser({
  email: adminEmail,
  password: adminPass,
  email_confirm: true,
});
await admin.from("profiles").insert({
  id: adminUser.user.id,
  email: adminEmail,
  name: "E2E Users Admin",
  role: "admin",
  status: "active",
});

const results = [];
const check = (name, ok) => results.push([name, Boolean(ok)]);
let browser;
let personId;

try {
  browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const base = "http://localhost:3000";

  await page.goto(`${base}/portal/login`, { waitUntil: "domcontentloaded" });
  await page.fill('input[name="email"]', adminEmail);
  await page.fill('input[name="password"]', adminPass);
  await page.click('button[type="submit"]');
  await page.waitForURL((u) => u.pathname === "/portal", { timeout: 25000 });

  await page.goto(`${base}/portal/users`, { waitUntil: "domcontentloaded" });
  const createForm = page.locator('form:has-text("Add a person")');
  await createForm.locator('input[name="email"]').fill(personEmail);
  await createForm.locator('input[name="name"]').fill("E2E Person");
  await createForm.locator('select[name="role"]').selectOption("team_member");
  await createForm.locator('input[name="password"]').fill(personPass);
  await createForm.locator('button:has-text("Create account")').click();
  await page.waitForSelector("text=Account created", { timeout: 25000 });
  check("account created", true);

  const { data: personProfile } = await admin
    .from("profiles")
    .select("id,role,status")
    .eq("email", personEmail)
    .single();
  personId = personProfile?.id;
  check("profile created as team member", personProfile?.role === "team_member" && personProfile?.status === "active");

  let row = page.locator("tr", { hasText: personEmail });
  await row.locator('select[name="role"]').selectOption("reviewer");
  await row.locator('button:has-text("Save")').click();
  await page.waitForSelector("text=Saved.", { timeout: 25000 });

  const { data: afterRole } = await admin.from("profiles").select("role").eq("id", personId).single();
  check("role changed to reviewer", afterRole?.role === "reviewer");

  row = page.locator("tr", { hasText: personEmail });
  await row.locator('button:has-text("Deactivate")').click();
  await row.locator('button:has-text("Reactivate")').waitFor({ timeout: 25000 });
  check("deactivate redirect completed", true);

  const { data: afterDeactivate } = await admin.from("profiles").select("status").eq("id", personId).single();
  check("profile deactivated", afterDeactivate?.status === "inactive");

  const blockedContext = await browser.newContext();
  const blockedPage = await blockedContext.newPage();
  await blockedPage.goto(`${base}/portal/login`, { waitUntil: "domcontentloaded" });
  await blockedPage.fill('input[name="email"]', personEmail);
  await blockedPage.fill('input[name="password"]', personPass);
  await blockedPage.click('button[type="submit"]');
  await blockedPage.waitForTimeout(2500);
  check("deactivated user cannot sign in", !blockedPage.url().includes("/portal") || blockedPage.url().includes("/portal/login"));
  await blockedContext.close();

  row = page.locator("tr", { hasText: personEmail });
  await row.locator('button:has-text("Reactivate")').click();
  await page.waitForSelector("text=Saved.", { timeout: 25000 });

  const activeContext = await browser.newContext();
  const activePage = await activeContext.newPage();
  await activePage.goto(`${base}/portal/login`, { waitUntil: "domcontentloaded" });
  await activePage.fill('input[name="email"]', personEmail);
  await activePage.fill('input[name="password"]', personPass);
  await activePage.click('button[type="submit"]');
  const reactivated = await activePage
    .waitForURL((u) => u.pathname === "/portal", { timeout: 25000 })
    .then(() => true)
    .catch(() => false);
  check("reactivated user can sign in", reactivated);
  const navText = await activePage.locator("body").innerText();
  check("reviewer sees inquiries nav", navText.includes("Inquiries"));
  await activeContext.close();
} finally {
  if (browser) await browser.close();
  if (personId) await admin.from("profiles").delete().eq("id", personId);
  const { data: list } = await admin.auth.admin.listUsers();
  for (const user of list.users.filter((u) => [personEmail, adminEmail].includes(u.email))) {
    await admin.auth.admin.deleteUser(user.id);
  }
  await admin.from("profiles").delete().eq("id", adminUser.user.id);
}

for (const [name, ok] of results) console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
const failed = results.filter(([, ok]) => !ok).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
