const counter = `
local count = redis.call("INCR", KEYS[1])
if count == 1 then redis.call("EXPIRE", KEYS[1], tonumber(ARGV[1])) end
if count > tonumber(ARGV[2]) then return math.max(1, redis.call("TTL", KEYS[1])) end
return 0`;

async function limit(key: string, seconds: number, maximum: number) {
  const endpoint = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!endpoint?.startsWith("https://") || !token) throw Error("Missing limiter");
  const response = await fetch(endpoint, {
    method: "POST", cache: "no-store", redirect: "error",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(["EVAL", counter, 1, key, seconds, maximum]),
    signal: AbortSignal.timeout(3000),
  });
  const { result } = await response.json();
  if (!response.ok || !Number.isSafeInteger(result) || result < 0) throw Error("Limiter unavailable");
  return result as number;
}

function waitFor(seconds: number) {
  return Response.json({ accepted: false }, {
    status: 429, headers: { "Retry-After": String(seconds) },
  });
}

export async function guard(request: Request, token: unknown, website: unknown) {
  const reject = (status: number) => Response.json({ accepted: false }, { status });
  if (website !== "" || typeof token !== "string" || !token.trim() || token.length > 2048)
    return reject(403);
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const host = process.env.CONTACT_HOSTNAME?.trim().toLowerCase();
  const ip = process.env.VERCEL === "1" ? request.headers.get("x-real-ip") : "shared";
  if (!secret || !host || !ip) {
  console.error("[Contact Guard] Missing configuration", {
    hasSecret: Boolean(secret),
    hasHostname: Boolean(host),
    hasIP: Boolean(ip),
  });

  return reject(503);
};
  try {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(secret + "|" + ip));
    const key = "contact:" + Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2, "0")).join("");
    console.info("[Contact Guard] Checking Redis");
    const delay = await limit(key + ":attempt", 600, 10);
    if (delay) return waitFor(delay);
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", cache: "no-store", body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return reject(503);
    const check = await response.json();
    console.info("[Contact Guard] Siteverify result", {
      success: check.success === true,
      hostnameMatches: check.hostname === host,
      actionMatches: check.action === "contact",
    });
    if (check.success !== true || check.hostname !== host || check.action !== "contact")
      return reject(403);
    const cooldown = await limit(key + ":send", 60, 1);
    return cooldown ? waitFor(cooldown) : null;
  } catch (error) {
  console.error("[Contact Guard] Security service failed", {
    type: error instanceof Error ? error.name : "UnknownError",
  });

  return reject(503);
}
}
