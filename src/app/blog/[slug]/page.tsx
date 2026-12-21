import { cache } from "react";
import { author, journalSeo } from "@/lib/journalSeo";
import ReadingTools from "./ReadingTools";
import "./reading.css";
import CodeBlock from "./CodeBlock";
import "./code.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { getPost, listPosts } from "@/lib/blog";
import { articleOutline } from "@/lib/articleOutline";
import "./article.css";

type Props = { params: Promise<{ slug: string }> };


const loadPost = cache(getPost);

export function generateStaticParams() {
  return listPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = loadPost((await params).slug);
  if (!post) notFound();
  const { url, image } = journalSeo(post);
  const images = image ? [{ url: image, width: 1200, height: 630, alt: post.title }] : [];
  return {
    alternates: url ? { canonical: url } : null,
    robots: { index: Boolean(url), follow: true },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images },
    title: post.title,
    description: post.excerpt,
    authors: [{ name: author }],
    openGraph: { type: "article", title: post.title, description: post.excerpt,
      section: post.category, siteName: author, url, images },
  };
}

export default async function ArticlePage({ params }: Props) {
  const post = loadPost((await params).slug);
  if (!post) notFound();
  const posts = listPosts();
  const index = posts.findIndex(item => item.slug === post.slug);
  const previous = posts[index + 1];
  const next = posts[index - 1];
  const { headings, plugin } = articleOutline();
  // Only evaluate trusted, repository-owned MDX on the server.
  const { default: Content } = await evaluate(post.body, {
    ...runtime, rehypePlugins: [plugin],
  });
  const date = new Date(post.date + "-01T00:00:00Z").toLocaleDateString("en-US", {
    month: "long", year: "numeric", timeZone: "UTC",
  });

  return (
    <main className="hj-reader" id="reader-top" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: journalSeo(post).json }} />
      <Link href="/#blog">← Back to Journal</Link>
      <article id="journal-entry">
        <header>
          <span>{post.category}</span>
          <h1 className="font-heading">{post.title}</h1>
          <p>{post.excerpt}</p>
          <div><b>{author}</b><time dateTime={post.date}>{date}</time>
            <span>{post.minutes} min read</span></div>
        </header>
        <div className="hj-reading">
          {headings.length > 0 && (
            <nav aria-label="Table of contents">
              <strong>On this page</strong>
              {headings.map(h => (
                <a key={h.id} href={`#${h.id}`} data-sub={h.nested}>{h.label}</a>
              ))}
            </nav>
          )}
          <div className="hj-prose"><Content components={{ pre: CodeBlock }} /></div>
        </div>
      </article>
      <ReadingTools key={post.slug} title={post.title} />
      <nav aria-label="More articles">
        {previous && <Link href={`/blog/${previous.slug}`}><small>← Previous</small>{previous.title}</Link>}
        {next && <Link href={`/blog/${next.slug}`}><small>Next →</small>{next.title}</Link>}
        <Link href="/#blog"><small>All articles</small>Back to Journal</Link>
      </nav>
    </main>
  );
}
