"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Timeline({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!list.current || typeof IntersectionObserver === "undefined") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (motion.matches || document.querySelector('#top[data-still="true"]')) continue;
        target.classList.add("jt-enter");
      }
    }, { rootMargin: "0px 0px -6% 0px" });

    for (const entry of Array.from(list.current.children)) observer.observe(entry);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={list} className="jt-list" aria-label="Education and experience">
      {children}
    </ol>
  );
}
