// Offline handler tests using Node 22.13+ and a simulated provider.
import {readFileSync} from "node:fs";
import {stripTypeScriptTypes} from "node:module";
import assert from "node:assert/strict";
const read = path => readFileSync("src/"+path+".ts","utf8");
const code = read("components/sections/contactValidation") + "\n" + read("data/contactTopics") +
  "\nconst openToWork = true;\n" + read("app/api/contact/guard") + "\n" + read("app/api/contact/route").replace(/^import .*;$/gm,"");
const {POST} = await import("data:text/javascript,"+encodeURIComponent(stripTypeScriptTypes(code)));
const input = {website:"",token:"mock",name:"Sample",company:"",reply:"a@example.com",message:"Test <b> & portfolio message",id:crypto.randomUUID(),topic:"project"};
const send = obj => POST(new Request("https://example.org/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...input,...obj})}));
let delay=0, cooldown=0, success=true, host="example.org", action="contact", offline=false;
let calls=0, status=200;
globalThis.fetch=async(url,options)=>{
  if(url==="https://redis.example.org"){
    if(offline) throw Error("offline");
    const [, , ,key, seconds, max]=JSON.parse(options.body);
    const attempt=key.endsWith(":attempt");
    assert.deepEqual([seconds,max],attempt?[600,10]:[60,1]);
    return Response.json({result:attempt?delay:cooldown});
  }
  if(url.includes("challenges.cloudflare.com")) return Response.json({success,hostname:host,action});
  calls++;
  assert.equal(url,"https://api.resend.com/emails");
  const payload=JSON.parse(options.body);
  assert.deepEqual(payload.to,["owner@example.org"]);
  assert.equal(payload.reply_to,input.reply);
  assert(payload.html.includes("&lt;b&gt; &amp;"));
  assert.equal(options.headers["Idempotency-Key"],"portfolio/"+input.id);
  return Response.json({id:"mock"},{status});
};
delete process.env.RESEND_API_KEY;
assert.equal((await send({})).status,503);
Object.assign(process.env,{VERCEL:"0",TURNSTILE_SECRET_KEY:"mock",CONTACT_HOSTNAME:"example.org",UPSTASH_REDIS_REST_URL:"https://redis.example.org",UPSTASH_REDIS_REST_TOKEN:"mock",CONTACT_FROM:"sender@example.org",CONTACT_TO:"owner@example.org",RESEND_API_KEY:"dummy"});
for(const [obj,expected] of [[{reply:"bad"},422],[{topic:"fake"},400],[{message:"short"},422],[{message:"x".repeat(13000)},413],[{reply:"a@example.com\n"},422]]) assert.equal((await send(obj)).status,expected);
for(const bad of [{website:"bot"},{token:""},{token:"x".repeat(2049)}]) assert.equal((await send(bad)).status,403);
success=false;assert.equal((await send({})).status,403);success=true;
host="wrong.example";assert.equal((await send({})).status,403);host="example.org";
action="other";assert.equal((await send({})).status,403);action="contact";
delay=40;assert.equal((await send({})).headers.get("Retry-After"),"40");delay=0;
cooldown=25;assert.equal((await send({})).status,429);cooldown=0;
offline=true;assert.equal((await send({})).status,503);offline=false;
const raw = (body,headers) => POST(new Request("https://example.org/api/contact",{method:"POST",headers,body}));
assert.equal((await raw("bad",{"Content-Type":"application/json"})).status,400);
assert.equal((await raw("bad",{"Content-Type":"text/plain"})).status,415);
assert.equal((await raw("{}",{"Content-Type":"application/json",Origin:"https://other.example"})).status,403);
process.env.VERCEL="1";
assert.equal((await send({})).status,503);
process.env.VERCEL="0";
for (const key of ["CONTACT_TO","CONTACT_FROM","CONTACT_HOSTNAME","TURNSTILE_SECRET_KEY","UPSTASH_REDIS_REST_URL","UPSTASH_REDIS_REST_TOKEN"]) {
  const original=process.env[key];
  delete process.env[key];
  assert.equal((await send({})).status,503,key);
  process.env[key]=original;
}
assert.equal(calls,0);
assert.deepEqual(await (await send({to:"other@example.org"})).json(),{accepted:true});
status=429;assert.equal((await send({})).status,429);
status=500;assert.equal((await send({})).status,502);
console.log("Offline contact tests passed");
