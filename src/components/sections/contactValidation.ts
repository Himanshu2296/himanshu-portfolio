export const messageLimit = 1000;
export const minimum = 20;
export const blank = { name: "", reply: "", company: "", message: "" };
export type Field = keyof typeof blank;

function emailFormat(address: string) {
  const [local, domain, ...extra] = address.split("@");
  if (!local || !domain || extra.length || local.length > 64) return false;
  if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local) ||
      local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  const labels = domain.split(".");
  return labels.length > 1 && labels.every(label =>
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

export function validate(values: typeof blank) {
  const errors: Partial<Record<Field, string>> = {};
  const { name, reply, company, message } = values;
  if (!name.trim()) errors.name = "Enter your name.";
  else if (name.length > 80) errors.name = "Use up to 80 characters.";
  if (!reply.trim()) errors.reply = "Enter your email address.";
  else if (reply.length > 254 || !emailFormat(reply.trim()))
    errors.reply = "Use an address like name@example.com.";
  if (company.length > 100) errors.company = "Use up to 100 characters.";
  if (!message.trim()) errors.message = "Enter a message.";
  else if (message.trim().length < minimum) errors.message = "Write at least 20 characters.";
  else if (message.length > messageLimit) errors.message = "Use up to 1,000 characters.";
  return errors;
}
