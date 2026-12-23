
export function contactDraft(href: string, name: string, reply: string, company: string, message: string) {
  const body = [
    message.trim(), "", name.trim(),
    ...(company.trim() ? [company.trim()] : []),
    "Reply to: " + reply.trim(),
  ].join("\n").replace(/\r?\n/g, "\r\n");
  const url = href + "&body=" + encodeURIComponent(body);
  return { body, url: url.length <= 1900 ? url : null };
}
