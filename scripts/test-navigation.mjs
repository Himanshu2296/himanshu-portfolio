import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import assert from "node:assert/strict";
const source = readFileSync("src/components/layout/activeSection.ts","utf8");
const { activeSection } = await import("data:text/javascript," + encodeURIComponent(stripTypeScriptTypes(source)));
const ids = ["top","about","projects","resume","blog","contact"];
const sections = ids.map((id,i)=>({id,top:1000*i,margin:id==="contact"?80:0}));
function at(scroll, end=false) {
  return activeSection(sections.map(s=>({...s,top:s.top-scroll})),100,end);
}
assert.equal(at(0),"top");
assert.equal(at(897),"top");
assert.equal(at(900),"about");
assert.equal(at(1900),"projects");
assert.equal(at(2900),"resume");
assert.equal(at(3890),"resume");
assert.equal(at(3900),"blog");
assert.equal(at(4810),"blog");
assert.equal(at(4820),"contact");
assert.equal(at(4790,true),"contact");
assert.equal(at(1200),"about");
assert.equal(activeSection([],100,false),"top");
console.log("12 navigation checks passed");
