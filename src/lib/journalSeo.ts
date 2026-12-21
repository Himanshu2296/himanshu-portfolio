export const author = "Himanshu Jaiswal";

export function siteOrigin() {
  const value = process.env.SITE_URL?.trim();
  if (!value) return null;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL must be an HTTPS origin without a path or credentials");
  }
  return url.origin;
}

export function journalSeo(post: {
  slug: string; title: string; category: string; excerpt: string; date: string;
}) {
  const origin = siteOrigin();
  const url = origin ? origin + "/blog/" + post.slug : undefined;
  const image = url ? url + "/cover" : undefined;
  const json = JSON.stringify({
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: post.title, description: post.excerpt, articleSection: post.category,
    datePublished: post.date, inLanguage: "en", url, mainEntityOfPage: url, image,
    author: { "@type": "Person", name: author, url: origin || undefined },
  }).replace(/</g, "\\u003c");
  return { url, image, json };
}
