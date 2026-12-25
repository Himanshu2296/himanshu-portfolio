import { guard } from "./guard";
import { validate } from "@/components/sections/contactValidation";
import { contactTopics } from "@/data/contactTopics";
import { openToWork } from "@/data/availability";

function fail(status: number) {
  return Response.json({ accepted: false }, { status });
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return fail(415);
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return fail(403);
  const reader = request.body?.getReader();
  if (!reader) return fail(400);
  let input;
  try {
    const bytes = new Uint8Array(12288);
    let length = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.length > bytes.length) {
        await reader.cancel();
        return fail(413);
      }
      bytes.set(value, length);
      length += value.length;
    }
    input = JSON.parse(new TextDecoder().decode(bytes.subarray(0, length)));
  } catch { return fail(400); }

  if (!input || typeof input !== "object") return fail(400);
  const { name, reply, company, message, topic, id } = input;
  const choice = contactTopics(openToWork).find(item => item.id === topic);
  if (!choice || typeof id !== "string" || !/^[a-f0-9-]{36}$/i.test(id) ||
      ![name, reply, company, message].every(value => typeof value === "string")) return fail(400);
  if ([name, reply, company].some(value => /[\r\n]/.test(value)) ||
      Object.keys(validate({ name, reply, company, message })).length) return fail(422);

  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM?.trim();
  const to = process.env.CONTACT_TO?.trim();
  if (!key || !from || !to) {
  console.error("[Contact API] Missing email configuration", {
    hasResendKey: Boolean(key),
    hasSender: Boolean(from),
    hasRecipient: Boolean(to),
  });

  return fail(503);
}
  const blocked = await guard(request, input.token, input.website);
  if (blocked) return blocked;
  const text = [name.trim(), company.trim(), reply.trim()].filter(Boolean).join("\n") +
    "\n\n" + message.trim();
  const html = `<div style="font:16px/1.6 Arial;color:#162237">
    <h2 style="color:#006270">${escapeHtml(choice.subject)}</h2>
    <div style="white-space:pre-wrap">${escapeHtml(text)}</div></div>`;
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json",
        "Idempotency-Key": "portfolio/" + id },
      body: JSON.stringify({ from, to: [to], reply_to: reply.trim(), subject: choice.subject, text, html }),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok) return fail(result.status === 429 ? 429 : 502);
    const receipt = await result.json();
    if (!receipt?.id) return fail(502);
    return Response.json({ accepted: true });
  } catch { return fail(502); }
}
