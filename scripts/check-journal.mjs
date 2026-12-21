import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";

const baseURL = process.env.TEST_URL || "http://localhost:3000";
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ baseURL, reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({width, height: 820});
    await page.goto("/#blog");
    const paths = await page.locator("#blog .hj-read").evaluateAll(links => links.map(a => a.pathname));
    assert(paths.length > 0);
    for (const path of ["/#blog", ...paths]) {
      if (path !== "/#blog") {
        assert.equal((await page.goto(path)).status(), 200);
        await page.getByRole("button", { name: "Copy link", exact: true }).waitFor();
        assert.equal(await page.locator("h1").count(), 1);
        const json = JSON.parse(await page.locator('#reader-top script[type="application/ld+json"]').first().textContent());
        assert.equal(json["@type"], "BlogPosting");
        if (json.url) {
          assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), json.url);
          assert.equal(await page.locator('meta[property="og:image"]').first().getAttribute("content"), json.image);
          assert.match((await context.request.get(path + "/cover")).headers()["content-type"], /image\/png/);
        }
      }
      await page.evaluate(() => document.fonts.ready);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1))
        errors.push(width + "px overflow at " + path);
      const result = await new AxeBuilder({page}).include(path === "/#blog" ? "#blog" : "#reader-top").analyze();
      for (const v of result.violations) errors.push([width,path,v.id,v.nodes.map(n => n.target)]);
    }
  }
  assert.deepEqual(errors, []);
  console.log("Journal checks passed");
} finally { await browser.close(); }
