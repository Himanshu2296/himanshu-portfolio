import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({hasTouch:true,reducedMotion:"reduce"});
  await page.goto(process.env.TEST_URL || "http://localhost:3000");
  const button=page.locator(".hj-menu");
  const nav=page.locator("#primary-links");
  for(const width of [320,390,767]){
    await page.setViewportSize({width,height:760});
    await button.tap();
    await nav.locator("a").first().waitFor();
    assert.equal(await button.getAttribute("aria-expanded"),"true");
    const rect=await nav.boundingBox();
    assert(rect && rect.x>=0 && rect.x+rect.width<=width+1);
    await page.keyboard.press("Tab");
    assert(await nav.locator("a").first().evaluate(el=>el===document.activeElement));
    await page.keyboard.press("Escape");
    assert(await button.evaluate(el=>el===document.activeElement));
    await button.tap();
    await page.touchscreen.tap(8,620);
    await nav.waitFor({state:"hidden"});
    await button.tap();
    await nav.locator('a[href="#projects"]').tap();
    await nav.waitFor({state:"hidden"});
    assert.equal(new URL(page.url()).hash,"#projects");
    await page.setViewportSize({width:768,height:760});
    await button.waitFor({state:"hidden"});
    await nav.waitFor();
  }
  console.log("Mobile navigation checks passed");
} finally { await browser.close(); }
