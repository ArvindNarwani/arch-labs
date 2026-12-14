import { chromium } from "playwright";
import fs from "node:fs";

const axeSource = fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const base = process.env.BASE_URL ?? "https://arch-labs.studio";
const pages = [
  "/",
  "/services",
  "/services/web-development",
  "/solutions",
  "/solutions/website-launch",
  "/work",
  "/work/lifeinno",
  "/blog",
  "/blog/five-step-process",
  "/about",
  "/process",
  "/contact",
  "/get-a-quote",
  "/security",
  "/cookie-policy",
  "/privacy",
  "/terms",
];

const browser = await chromium.launch();
const summary = new Map();

for (const path of pages) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1200);
    await page.addScriptTag({ content: axeSource });
    const result = await page.evaluate(async () => {
      const res = await window.axe.run(document, { resultTypes: ["violations"] });
      return res.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
      }));
    });
    if (result.length === 0) {
      console.log(`${path}  clean`);
    } else {
      console.log(`${path}  ${result.map((v) => `${v.id}(${v.impact}, ${v.nodes})`).join(", ")}`);
      for (const v of result) {
        const entry = summary.get(v.id) ?? { pages: 0, nodes: 0, impact: v.impact, targets: [] };
        entry.pages += 1;
        entry.nodes += v.nodes;
        entry.targets.push(...v.targets);
        summary.set(v.id, entry);
      }
    }
  } catch (error) {
    console.log(`${path}  ERROR ${error.message.split("\n")[0]}`);
  }
  await page.close();
}

console.log("\nSUMMARY");
for (const [id, v] of [...summary.entries()].sort((a, b) => b[1].nodes - a[1].nodes)) {
  console.log(`${id} (${v.impact}) pages=${v.pages} nodes=${v.nodes}`);
  console.log(`  e.g. ${[...new Set(v.targets)].slice(0, 5).join(" | ")}`);
}

await browser.close();
