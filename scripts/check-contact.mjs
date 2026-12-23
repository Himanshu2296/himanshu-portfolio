import {chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch();
const failures = [];
try {
  const context = await browser.newContext({reducedMotion:"reduce",serviceWorkers:"block"});
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.on("pageerror", e => failures.push(e.message));
  let status=503, calls=0;
  // Replace only the local UI's external widget and intercept submissions in this browser.
  await context.route("https://challenges.cloudflare.com/turnstile/**", route=>route.fulfill({
    contentType:"application/javascript",body:`window.turnstile={
      render(el,opts){el.style.height="140px";opts.callback("mock");return "local"},
      remove(){}
    }`}));
  await context.route("**/api/contact**", async route => {
    calls++;
    await route.fulfill({status,headers:{"Retry-After":"3"},json:{accepted:status===200}});
  });
  await page.goto("http://localhost:3000/#contact");
  const form=page.locator("#contact form");
  const submit=form.locator("button[type=submit]");
  await form.getByRole("button",{name:"Send message"}).waitFor();
  await page.evaluate(()=>document.fonts.ready);
  for(const width of [320,390,768,840,841,1024,1440]){
    await page.setViewportSize({width,height:860});
    await page.locator("#contact").scrollIntoViewIfNeeded();
    const issues=await page.locator("#contact").evaluate(root=>{
      const bad=[];
      for(const el of root.querySelectorAll('a,button,textarea,input:not([name=website])')){
        const r=el.getBoundingClientRect();
        if(r.left < -1 || r.right>innerWidth+1 || r.height<24)bad.push(el.id||el.tagName);
      }
      if(root.scrollWidth>root.clientWidth+1)bad.push("overflow");
      return bad;
    });
    if(issues.length) failures.push({width,issues});
    if([320,768,1440].includes(width)){
      const report=await new AxeBuilder({page}).include("#contact").analyze();
      for(const v of report.violations)failures.push({width,rule:v.id,targets:v.nodes.map(n=>n.target)});
    }
    console.log("Checked",width);
  }
  await submit.focus();
  await page.keyboard.press("Enter");
  await page.locator("#hj-name:focus").waitFor();
  assert.equal(calls,0);
  await page.fill("#hj-name","Example visitor");
  await page.fill("#hj-reply","visitor@example.org");
  const message="Please tell me about your local language model project.";
  await page.fill("#hj-message",message);
  for(const [code,expected] of [[503,"Form temporarily unavailable"],[403,"Verification failed"],[429,"Please wait before retrying"],[200,"Thanks for reaching out!"]]){
    status=code;
    await form.getByRole("button",{name:"Send message"}).click();
    await page.getByText(expected,{exact:true}).waitFor();
    assert.equal(await page.inputValue("#hj-message"),code===200?"":message);
    if(code===429||code===200)assert(await submit.isDisabled());
  }
  assert.equal(calls,4);
  assert.deepEqual(failures,[]);
  console.log("Contact browser checks passed with simulated services");
} finally {await browser.close()}
