import { ImageResponse } from "next/og";
import { getPost, listPosts } from "@/lib/blog";
import { author } from "@/lib/journalSeo";

export const dynamic = "force-static";

export function generateStaticParams() {
  return listPosts().map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const post = getPost((await context.params).slug);
  if (!post) return new Response(null, { status: 404 });
  const title = post.title.length > 130 ? post.title.slice(0, 127) + "..." : post.title;
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: 76, color: "#f2f6ff",
      backgroundImage: "linear-gradient(125deg, #083342, #070b15, #271850)" }}>
      <div style={{ display: "flex", color: "#50e9fa", fontSize: 28, letterSpacing: 4 }}>
        HJ. / JOURNAL
      </div>
      <div style={{ display: "flex", fontSize: title.length > 85 ? 54 : 68,
        fontWeight: 700, lineHeight: 1.1, letterSpacing: -2 }}>{title}</div>
      <div style={{ display: "flex", fontSize: 30, color: "#c8bcff" }}>
        {author} · {post.category}
      </div>
    </div>, { width: 1200, height: 630 }
  );
}
