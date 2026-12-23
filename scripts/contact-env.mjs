import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
const production = process.argv.includes("--production");
for (const file of [".env.production.local",".env.local",".env.production",".env"])
  if (existsSync(file)) loadEnvFile(file);
const e = process.env;
const errors = [];
const keys = ["RESEND_API_KEY","CONTACT_FROM","CONTACT_TO","NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "TURNSTILE_SECRET_KEY","CONTACT_HOSTNAME","UPSTASH_REDIS_REST_URL","UPSTASH_REDIS_REST_TOKEN"];
for (const key of keys) {
  if (!e[key]?.trim() || /^(your_|replace_|<)/i.test(e[key])) errors.push(key + " missing or placeholder");
  if (!key.startsWith("NEXT_PUBLIC_") && e["NEXT_PUBLIC_"+key]) errors.push("Remove NEXT_PUBLIC_"+key);
}
const host = e.CONTACT_HOSTNAME || "";
if (!/^[a-z0-9.-]+$/i.test(host)) errors.push("Use a bare CONTACT_HOSTNAME");
if (!/^https:\/\/[a-z0-9.-]+\/?$/i.test(e.UPSTASH_REDIS_REST_URL || "")) errors.push("Check the Redis HTTPS URL");
for(const k of ["CONTACT_FROM","CONTACT_TO"]) if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(e[k]||"")) errors.push(k+" needs a single email address");
if (production) {
  if (host === "localhost" || host === "127.0.0.1" || !host.includes(".")) errors.push("Use a public hostname");
  if (e.SITE_URL?.replace(/\/$/,"") !== "https://"+host) errors.push("SITE_URL should match the public HTTPS hostname");
  if (e.CONTACT_FROM?.endsWith("@resend.dev")) errors.push("Replace the testing sender with a verified domain");
} else if (host !== "localhost") errors.push("Expected localhost for the local live widget");
if(errors.length) { console.error(errors.join("\n")); process.exitCode=1; }
else console.log("Configuration format passed. Provider credentials and domain ownership are unverified.");
