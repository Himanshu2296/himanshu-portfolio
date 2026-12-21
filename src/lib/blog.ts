import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const directory = join(process.cwd(), "content", "blog");

function readPost(file: string) {
  const slug = file.slice(0, -4);
  const raw = readFileSync(join(directory, file), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]+?)\n---\n([\s\S]+)$/.exec(raw);
  if (!match || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
    throw new Error(file + " needs a lowercase slug, JSON front matter and body");
  const meta: Record<string, unknown> = JSON.parse(match[1]);
  function field(key: string) {
    const value = meta[key];
    if (typeof value !== "string" || !value.trim()) throw new Error(file + " missing " + key);
    return value.trim();
  }
  const date = field("date");
  const body = match[2].trim();
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(date) || typeof meta.draft !== "boolean" || !body)
    throw new Error(file + " needs YYYY-MM, boolean draft and article text");
  return { slug, date, title: field("title"), excerpt: field("excerpt"),
    category: field("category"), draft: meta.draft, body,
    minutes: Math.ceil(body.split(/\s+/).length / 200) };
}

function published() {
  const files = readdirSync(directory).filter(name => name.endsWith(".mdx"));
  return files.map(readPost).filter(post => !post.draft)
    .sort((a,b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

function openingParagraph(body: string) {
  const paragraph = body.split(/\n\s*\n/).map(part => part.trim())
    .find(part => /^[\p{L}\p{N}“"‘]/u.test(part) && !/[<>{}]/.test(part));
  if (!paragraph) return "";
  const words = paragraph.split(/\s+/);
  return words.slice(0, 65).join(" ") + (words.length > 65 ? "…" : "");
}

export function listPosts() {
  return published().map(({ slug, title, excerpt, category, date, minutes, body }) =>
    ({ slug, title, excerpt, category, date, minutes, preview: openingParagraph(body) }));
}

export function getPost(slug: string) {
  return published().find(post => post.slug === slug);
}
