
import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/blog";
import { siteOrigin } from "@/lib/journalSeo";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = (
    siteOrigin() || "https://himanshu2296.vercel.app"
  ).replace(/\/+$/, "");

  return [
    {
      url: `${origin}/`,
    },
    ...listPosts().map(({ slug }) => ({
      url: `${origin}/blog/${slug}`,
    })),
  ];
}
