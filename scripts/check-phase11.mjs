import {chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import {mkdirSync,writeFileSync} from "node:fs";
const base=process.env.TEST_URL || "http://localhost:3000";
const dir="phase11-results";
mkdirSync(dir,{recursive:true});
const failures=[],checks=[];
const browser=await chromium.launch();
try {
  const context=await browser.newContext({hasTouch:true,reducedMotion:"reduce"});
  const page=await context.newPage();
  page.setDefaultTimeout(8000);
  page.on("pageerror",error=>failures.push(error.message));
  const settings=page.locator(".hj-bar .hj-settings-button");
  const menu=page.locator(".hj-menu");
  const dialog=page.locator(".hj-settings");
  const nav=page.locator("#primary-links");
  const footer=page.locator(".hj-site-footer");
  const close=async()=>{
    await page.keyboard.press("Escape");
    await dialog.waitFor({state:"hidden"});
    assert(await settings.evaluate(el=>el===document.activeElement),"Return focus to settings");
  };
  async function audit(selector,label){
    const result=await new AxeBuilder({page}).include(selector).analyze();
    for(const v of result.violations) failures.push({label,rule:v.id,help:v.helpUrl,targets:v.nodes.map(n=>n.target)});
    checks.push({label,axeRulesPassed:result.passes.length,reviewManually:result.incomplete.map(v=>v.id)});
  }
  async function bounds(selector,label){
    const bad=await page.locator(selector).evaluateAll(els=>els.flatMap(el=>{
      const r=el.getBoundingClientRect();
      if(!r.width || getComputedStyle(el).visibility==="hidden")return [];
      return r.left < -1 || r.right > innerWidth+1 || el.scrollWidth>el.clientWidth+2 ?
        [el.id||el.className||el.tagName]:[];
    }));
    if(bad.length) failures.push({label,overflow:bad});
  }
  await page.goto(base);
  await page.waitForSelector("html[data-hj-size]");
  await page.keyboard.press("Tab");
  assert(await page.locator(".hj-skip").evaluate(el=>el===document.activeElement),"Skip link should receive first Tab");
  await page.keyboard.press("Enter");
  await page.waitForSelector("#top:focus");
  for(const width of [320,390,767,768,1024,1440]){
    await page.setViewportSize({width,height:820});
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await menu.isVisible(),width<768);
    if(width<768){
      await menu.tap();
      await nav.waitFor();
      await bounds("#primary-links a",width+" menu");
      await settings.tap();
      await dialog.waitFor();
      assert.equal(await menu.getAttribute("aria-expanded"),"false");
      await close();
    }
    for(const enlarged of [false,true]){
      const label=width+"px "+(enlarged?"125% high contrast":"default");
      await settings.click();
      await dialog.waitFor();
      if(enlarged){
        await dialog.locator("select").selectOption("125");
        await dialog.getByLabel("High contrast").check();
        await dialog.getByLabel("Reduce motion").check();
      } else await dialog.getByText("Reset preferences").click();
      await page.waitForSelector('html[data-hj-size="'+(enlarged?125:100)+'"]');
      await bounds(".hj-settings,.hj-settings button,.hj-settings select",label+" settings");
      if([320,1440].includes(width))await audit(".hj-settings",label+" settings");
      await close();
      if(enlarged){
        assert.equal(await page.locator("#top").getAttribute("data-still"),"true");
        assert.equal(await page.locator("html").getAttribute("data-hj-contrast"),"high");
      }
      await bounds(".hj-bar,.hj-bar a,.hj-footer-panel,.hj-site-footer a,.hj-wordmark",label);
      await footer.scrollIntoViewIfNeeded();
      if([320,768,1440].includes(width)){
        await audit(".hj-bar",label+" navbar");
        await audit(".hj-site-footer",label+" footer");
        await footer.screenshot({path:dir+"/"+width+"-"+(enlarged?"large":"default")+".png"});
      }
      checks.push({label,layoutChecked:true});
    }
  }
  await page.reload();
  await page.waitForSelector('html[data-hj-size="125"][data-hj-motion="off"][data-hj-contrast="high"]');
  await page.locator('#primary-links a[href="#projects"]').click();
  await page.waitForSelector('#primary-links a[href="#projects"][aria-current="location"]');
  await page.locator(".hj-return").click();
  await page.waitForFunction(()=>window.scrollY<=2);
  await settings.click();
  await dialog.getByText("Reset preferences").click();
  await close();
  assert.equal(await page.locator("html").getAttribute("data-hj-size"),"100");
  checks.push({navigationAndReset:true});
} catch(error) {
  failures.push(String(error));
} finally {
  writeFileSync(dir+"/report.json",JSON.stringify({checks,failures},null,2));
  await browser.close();
}
console.log("See phase11-results/report.json");
if(failures.length){console.error(failures);process.exitCode=1;}
else console.log("Automated Phase 11 checks passed");
