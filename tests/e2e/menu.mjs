import { chromium } from "playwright";

const WIDTHS = [390, 768, 1024, 1280, 1440];
const OUT = process.env.SHOT_DIR ?? "menu-checks";
const browser = await chromium.launch();
const results = [];

for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);

  const base = await page.evaluate(() => {
    const nav = document.querySelector('nav[aria-label="Primary"]');
    const burger = document.querySelector('button[aria-controls="mobile-menu"]');
    const cta = document.querySelector('header nav[aria-label="Primary"] ~ div a[href="/get-a-quote"]') ||
                [...document.querySelectorAll('header a[href="/get-a-quote"]')].find((a) => {
                  const r = a.getBoundingClientRect();
                  return r.width > 0 && r.top < 120;
                });
    const vis = (el) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && getComputedStyle(el).display !== "none" && getComputedStyle(el).visibility !== "hidden";
    };
    const links = nav ? [...nav.querySelectorAll("a")].map((a) => ({
      text: (a.textContent || "").trim(),
      left: Math.round(a.getBoundingClientRect().left),
      right: Math.round(a.getBoundingClientRect().right),
    })) : [];
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      navVisible: vis(nav),
      burgerVisible: vis(burger),
      links,
      ctaLeft: cta ? Math.round(cta.getBoundingClientRect().left) : null,
    };
  });

  const row = { width, ...base, menu: null };
  if (!base.burgerVisible) {
    row.error = "no hamburger to open";
  } else {
    await page.click('button[aria-controls="mobile-menu"]');
    await page.waitForTimeout(800);
    row.menu = await page.evaluate(() => {
      const panel = document.getElementById("mobile-menu");
      const cta = panel?.querySelector('a[href="/get-a-quote"]');
      const items = panel ? panel.querySelectorAll("nav a").length : 0;
      if (cta) cta.scrollIntoView({ block: "nearest" });
      const r = cta?.getBoundingClientRect();
      return {
        items,
        ctaVisible: !!r && r.width > 0 && r.top >= 0 && r.bottom <= window.innerHeight,
        panelScrollHeight: panel?.scrollHeight ?? 0,
        panelClientHeight: panel?.clientHeight ?? 0,
        overflowY: panel ? getComputedStyle(panel).overflowY : "",
      };
    });
    await page.screenshot({ path: `${OUT}-${width}.png` });
  }
  results.push(row);
  await page.close();
}

await browser.close();
for (const r of results) {
  const expectsDesktop = r.width >= 1280;
  const navOk = r.navVisible === expectsDesktop;
  const burgerOk = r.burgerVisible === !expectsDesktop;
  const overflowOk = r.scrollWidth <= r.innerWidth + 1;
  const noOverlap = expectsDesktop && r.ctaLeft != null
    ? r.links.every((l) => l.right <= r.ctaLeft)
    : true;
  const menuOk = r.menu ? (r.menu.items === 9 && r.menu.ctaVisible) : false;
  console.log(
    `${r.width}px | nav:${r.navVisible ? "shown" : "hidden"} ${navOk ? "OK" : "FAIL"} | burger:${r.burgerVisible ? "shown" : "hidden"} ${burgerOk ? "OK" : "FAIL"} | overflow:${overflowOk ? "none" : "YES"} | overlap:${noOverlap ? "none" : "YES"} | menu:${r.menu ? `items=${r.menu.items} cta=${r.menu.ctaVisible} scroll=${r.menu.panelScrollHeight}/${r.menu.panelClientHeight} ${menuOk ? "OK" : "FAIL"}` : "n/a"}`
  );
  if (r.links.length) console.log(`         links: ${r.links.map((l) => l.text).join(", ")}`);
}
