import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/blog";
import { siteOrigin } from "@/lib/journalSeo";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!origin) return [];
  return [{ url: origin + "/" }, ...listPosts().map(({ slug }) => ({
    url: origin + "/blog/" + slug,
  }))];
}
