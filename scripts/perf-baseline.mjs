import {existsSync,readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {join,resolve} from "node:path";
import {execFileSync} from "node:child_process";
import {createRequire} from "node:module";
import {cpus} from "node:os";

export function median(values) {
  const nums = values.filter(Number.isFinite).sort((a,b)=>a-b);
  return nums.length === 3 ? nums[1] : null;
}
export function metrics(report) {
  if(report.runtimeError) throw Error(report.runtimeError.message);
  const a=report.audits;
  const value=id=>a[id]?.numericValue ?? null;
  const score=report.categories.performance.score;
  return {
    performance:score==null?null:Math.round(score*100),
    LCP_ms:value("largest-contentful-paint"),
    FCP_ms:value("first-contentful-paint"),
    CLS:value("cumulative-layout-shift"),
    TBT_ms:value("total-blocking-time"),
    speedIndex_ms:value("speed-index"),
    transferred_bytes:value("total-byte-weight"),
    JS_bytes:a["resource-summary"]?.details?.items?.find(x=>x.resourceType==="script")?.transferSize??null,
  };
}
async function run(){
  const url=new URL(process.env.TEST_URL||"http://localhost:3001/");
  if(url.username||url.password||url.search||url.hash)throw Error("Use a clean URL without credentials, query or fragment");
  const local=["localhost","127.0.0.1","[::1]"].includes(url.hostname);
  if(!local&&url.protocol!=="https:")throw Error("Use HTTPS for deployed pages");
  if(local&&!existsSync(".next/BUILD_ID")) throw Error("Build the project and start its production server first.");
  const pkgDir=resolve("node_modules/lighthouse");
  const pkg=JSON.parse(readFileSync(join(pkgDir,"package.json"),"utf8"));
  const cli=join(pkgDir,typeof pkg.bin==="string"?pkg.bin:pkg.bin.lighthouse);
  const probe=await fetch(url,{signal:AbortSignal.timeout(30000)});
  if(!probe.ok)throw Error("Server returned "+probe.status);
  await probe.text();
  const output=join("performance-results",new Date().toISOString().replace(/[:.]/g,"-"));
  mkdirSync(output,{recursive:true});
  const results={url:url.href,node:process.version,cpu:cpus()[0]?.model,lighthouse:pkg.version,
    build:local?readFileSync(".next/BUILD_ID","utf8").trim():null,runs:[],medians:{}};
  for(const device of ["mobile","desktop"]){
    const rows=[];
    for(let n=1;n<=3;n++){
      const name=device+"-"+n;
      console.log("Auditing",name);
      const file=resolve(output,name+".json");
      execFileSync(process.execPath,[cli,url.href,"--quiet","--chrome-flags=--headless","--output=json",
        "--output-path="+file,...(device==="desktop"?["--preset=desktop"]:[])],{stdio:"inherit",timeout:180000});
      const report=JSON.parse(readFileSync(file,"utf8"));
      if(report.configSettings.formFactor!==device)throw Error("Unexpected device preset");
      const row=metrics(report);
      if(row.LCP_ms===null||row.performance===null)throw Error("Incomplete audit. Inspect "+file);
      rows.push(row);
      results.runs.push({name,...row,warnings:report.runWarnings,agent:report.userAgent});
    }
    results.medians[device]=Object.fromEntries(Object.keys(rows[0]).map(k=>[k,median(rows.map(r=>r[k]))]));
  }
  console.table(results.medians);
  writeFileSync(join(output,"summary.json"),JSON.stringify(results,null,2));
  console.log("Saved Lighthouse reports in",output);
  const {chromium}=createRequire(import.meta.url)("playwright");
  const browser=await chromium.launch();
  try {
    for(const width of [390,1440]){
      const page=await browser.newPage({viewport:{width,height:width===390?844:900}});
      await page.addInitScript(()=>{
        window.__hjPaint=null;
        new PerformanceObserver(list=>{
          const e=list.getEntries().at(-1);
          if(e)window.__hjPaint={element:e.element?.tagName,id:e.element?.id,className:e.element?.getAttribute("class"),url:e.url?.split("?")[0],paintMs:e.startTime};
        }).observe({type:"largest-contentful-paint",buffered:true});
      });
      await page.goto(url.href,{waitUntil:"load",timeout:60000});
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForTimeout(3000);
      const details=await page.evaluate(()=>({
        largestContentfulPaint:window.__hjPaint,
        heroRequests:performance.getEntriesByType("resource").filter(r=>r.name.includes("himanshu.webp")).map(r=>({
          initiatedBy:r.initiatorType,startMs:r.startTime,endMs:r.responseEnd,bytes:r.transferSize})),
        overflow:document.documentElement.scrollWidth>innerWidth+1
      }));
      writeFileSync(join(output,width+"-paint.json"),JSON.stringify(details,null,2));
      await page.screenshot({path:join(output,width+".png")});
      await page.close();
    }
  }finally{await browser.close();}
}
if(process.argv.includes("--self-test")){
  const {default:assert}=await import("node:assert/strict");
  assert.equal(median([42,9,20]),20);
  assert.equal(median([42,null,20]),null);
  const row=metrics({categories:{performance:{score:.93}},audits:{"cumulative-layout-shift":{numericValue:0},"largest-contentful-paint":{numericValue:1720}}});
  assert.equal(row.CLS,0);assert.equal(row.performance,93);assert.equal(row.LCP_ms,1720);
  assert.throws(()=>metrics({runtimeError:{message:"failure"}}));
  console.log("Report parser and median tests passed");
}else await run();
