"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { listPosts } from "@/lib/blog";
import { filterArticles } from "./filterArticles";

const month = new Intl.DateTimeFormat("en-US", {
  month: "long", year: "numeric", timeZone: "UTC",
});

function Signal() {
  return (
    <svg className="hj-signal" viewBox="0 0 400 260" aria-hidden="true">
      <defs>
        <linearGradient id="journal-spectrum" x2="100%" y2="30%">
          <stop stopColor="#00edff" />
          <stop offset="1" stopColor="#a580ff" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#journal-spectrum)">
        {Array.from({ length: 34 }, (_, i) => (
          <path key={i} opacity={0.4 + i / 60}
            d={`M0 ${90+i*3} C125 ${-140+i*11} 230 ${400-i*13} 400 ${100+i*2}`} />
        ))}
      </g>
    </svg>
  );
}

export default function JournalExplorer({ posts }: { posts: ReturnType<typeof listPosts> }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const categories = Array.from(new Set(posts.map(post => post.category)));
  const results = filterArticles(posts, query, category);

  function clearSearch() {
    setQuery("");
    input.current?.focus();
  }

  if (!posts.length) return <p className="mt-8">New articles are in progress.</p>;

  return (
    <>
      <div className="hj-tools" role="search" aria-label="Journal">
        <div className="hj-query">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
          </svg>
          <input ref={input} type="search" aria-label="Search articles"
            placeholder="Search articles" value={query}
            onChange={event => setQuery(event.target.value)} />
          {query && <button type="button" onClick={clearSearch}>Clear</button>}
        </div>
        <div className="hj-topics" role="group" aria-label="Article category">
          {["", ...categories].map(topic => (
            <button key={topic} type="button" aria-pressed={category === topic}
              onClick={() => setCategory(topic)}>
              {topic || "All topics"}
            </button>
          ))}
        </div>
        <p role="status" aria-atomic="true">
          {results.length} {results.length === 1 ? "article" : "articles"}
          {category && ` in ${category}`}
        </p>
      </div>
      {!results.length && (
        <div className="hj-empty">
          <h3>No matching articles</h3>
          <p>Try a shorter search or choose another topic.</p>
          <button type="button" onClick={() => { setCategory(""); clearSearch(); }}>
            Reset filters
          </button>
        </div>
      )}
      <div className="hj-journal">
        {results.map((post, index) => (
          <article key={post.slug}>
            {index === 0 && <Signal />}
            <div>
              <header>
                {index === 0 && <strong>{post.slug === posts[0]?.slug ? "Featured" : "Top match"}</strong>}
                <span>{post.category}</span>
              </header>
              <h3 className="font-heading">{post.title}</h3>
              <p>{post.excerpt}</p>
              <footer>
                <time dateTime={post.date}>{month.format(new Date(post.date + "-01T00:00:00Z"))}</time>
                <span>{post.minutes} min read</span>
                <Link className="hj-read" href={`/blog/${post.slug}`}>Read article <span className="sr-only">{post.title}</span> →</Link>
              </footer>
              {post.preview && (
                <details className="hj-preview">
                  <summary>
                    <span className="hj-show">Preview article</span>
                    <span className="hj-hide">Close preview</span>
                    <span className="sr-only"> — {post.title}</span>
                    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M4 7l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </summary>
                  <p>{post.preview}</p>
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
