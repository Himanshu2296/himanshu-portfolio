/* eslint-disable @typescript-eslint/no-require-imports */
// Run with the local dev server running. Screenshots can contain personal data.
const {chromium}=require("playwright");
const fs=require("node:fs");
const assert=require("node:assert/strict");
const sizes=[[320,568],[390,844],[560,800],[600,900],[601,900],[768,1024],
  [844,390],[859,950],[860,950],[920,960],[921,960],[1366,768],[1920,1080]];
const out="phase7-results";
const base="http://localhost:3000";
async function check(page,root) {
  const problems=await page.locator(root).evaluate(el=>{
    const issues=[];
    for(const item of [el,...el.querySelectorAll("*")]){
      if(item.closest(".sr-only") || !item.getClientRects().length) continue;
      const r=item.getBoundingClientRect();
      if(r.left < -1 || r.right > document.documentElement.clientWidth+1)
        issues.push("Overflow "+item.outerHTML.slice(0,80));
      if(item.matches("button,a,summary") && r.height<43.9)
        issues.push("Short control "+item.innerText);
      if(item.matches(".cv-toolbar,.cv-header,.cv-panel,.jt-card,.hj-milestones li") &&
         item.scrollWidth>item.clientWidth+1) issues.push("Clipped "+item.className);
    }
    return issues;
  });
  assert.deepEqual(problems,[]);
}
(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const browser=await chromium.launch({channel:"msedge"});
  try {
    for(const [width,height] of sizes) {
      const page=await browser.newPage({viewport:{width,height},hasTouch:width<860,reducedMotion:"reduce"});
      page.setDefaultTimeout(8000);
      const capture=[320,390,844,1366].includes(width);
      try {
        await page.goto(base+"/#resume",{waitUntil:"domcontentloaded"});
        await page.locator("#resume .jt-card").first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        await check(page,"#resume");
        const columns=await page.locator(".jt-entry").first().evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length);
        assert.equal(columns,width<860?2:3);
        const coursework=page.locator(".degree-info summary").first();
        if(await coursework.count()) {await coursework.click();await check(page,"#resume");}
        if(capture)await page.locator("#resume").screenshot({path:out+"/"+width+"-journey.png",animations:"disabled"});
        const preview=page.locator(".cv-actions button");
        if(await preview.count()){
          await preview.click();
          const dialog=page.locator(".cv-dialog[open]");
          await dialog.waitFor();
          await check(page,".cv-dialog");
          assert.equal(await dialog.locator("iframe").getAttribute("src"),"/resume.pdf");
          assert.equal(await dialog.locator("a[download]").getAttribute("href"),"/resume.pdf");
          await dialog.locator(".cv-toolbar button").click();
          await page.locator('.cv-dialog[data-expanded=true]').waitFor();
          await check(page,".cv-panel");
          if(capture)await page.screenshot({path:out+"/"+width+"-viewer.png"});
          await dialog.locator(".cv-toolbar button").click();
          await page.locator('.cv-dialog[data-expanded=false]').waitFor();
          await page.keyboard.press("Escape");
          await dialog.waitFor({state:"hidden"});
          await page.waitForFunction(()=>document.activeElement===document.querySelector(".cv-actions button"));
        } else console.log("SKIP PDF preview at",width,"(check public/resume.pdf)");
        console.log("PASS",width,height);
      } catch(e) {
        process.exitCode=1;
        console.error("FAIL",width,e.message);
        await page.screenshot({path:out+"/"+width+"-failure.png"}).catch(()=>{});
        if(!(await page.locator("#resume").count()))break;
      } finally {await page.close();}
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e.message);process.exitCode=1;});
