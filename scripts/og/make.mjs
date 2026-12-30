/** Makes the share images in public/og-images/courses. Run `npm run og`. */
import { mkdirSync } from "fs";
import { resolve } from "path";
import { chromium } from "playwright";
import { createServer } from "vite";

const root = resolve(import.meta.dirname, "../..");
const out = resolve(root, "public/og-images/courses");
mkdirSync(out, { recursive: true });

const server = await createServer({ root, server: { port: 4190 }, logLevel: "error" });
await server.listen();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(`${server.resolvedUrls.local[0]}scripts/og/index.html`, { waitUntil: "networkidle" });
  await page.waitForSelector("[data-card]", { timeout: 10_000 });
  await page.evaluate(() => document.fonts.ready);
  if (!(await page.evaluate(() => document.fonts.check("700 68px Inter")))) throw new Error("The Inter font did not load");
  for (const card of await page.locator("[data-card]").all()) {
    const id = await card.getAttribute("data-card");
    const spill = await card.evaluate((el) => el.lastElementChild.getBoundingClientRect().top - el.getBoundingClientRect().top < 130);
    if (spill) throw new Error(`The text of "${id}" is too long for its image`);
    await card.screenshot({ path: resolve(out, `${id}.jpg`), type: "jpeg", quality: 88 });
    console.log(`${id}.jpg`);
  }
} finally {
  await browser.close();
  await server.close();
}
