"use client";

import DisplaySettings from "@/components/layout/DisplaySettings";
import { useEffect, useState } from "react";
import { progress, shareData } from "./reading";

export default function ReadingTools({ title }: { title: string }) {
  const [percent, setPercent] = useState(0);
  const [data, setData] = useState<ReturnType<typeof shareData>>();
  const [status, setStatus] = useState("");

  useEffect(() => {
    const article = document.getElementById("journal-entry");
    if (!article) return;
    let frame = 0;
    let initialized = false;
    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!article) return;
        const y = Math.max(0, window.scrollY);
        setPercent(progress(y, article.getBoundingClientRect().bottom + y, window.innerHeight));
        if (!initialized) { setData(shareData(window.location.href, title)); initialized = true; }
      });
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(article);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [title]);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    if (!data) return;
    try {
      await navigator.clipboard.writeText(data.url);
      setStatus("Link copied");
    } catch {
      setStatus("Copy the link below");
    }
  }

  return (
    <aside className="hj-share" aria-label="Article tools">
      <div className="hj-meter" role="progressbar" aria-label="Article scroll progress"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <div style={{ transform: `scaleX(${percent / 100})` }} />
      </div>
      <div className="hj-end">
        <DisplaySettings />
        <span>{percent === 100 ? "✓ End of article" : percent + "% through article"}</span>
        <a href="#reader-top">Back to top ↑</a>
      </div>
      <h2>Share this article</h2>
      <div className="hj-actions-share">
        {data && Object.entries(data.links).map(([name, href]) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer"
            aria-label={`Share on ${name} (opens in a new tab)`}>{name} ↗</a>
        ))}
        <button type="button" disabled={!data} onClick={copy}>Copy link</button>
      </div>
      <p role="status">{status}</p>
      {status === "Copy the link below" && data && (
        <input aria-label="Article link" readOnly value={data.url} onFocus={e => e.target.select()} />
      )}
    </aside>
  );
}
