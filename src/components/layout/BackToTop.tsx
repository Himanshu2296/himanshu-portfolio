"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import "./back-to-top.css";

export default function BackToTop() {
  const link = useRef<HTMLAnchorElement>(null);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const anchor = link.current;
    const circle = ring.current;
    if (!anchor || !circle) return;
    const base = document.querySelector(".hj-footer-base");
    const hero = document.getElementById("top");
    let frame = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const distance = document.documentElement.scrollHeight - height;
      const y = Math.max(0, window.scrollY);
      const fraction = distance > 0 ? Math.min(1, y / distance) : 0;
      const nearFooter = base && base.getBoundingClientRect().top <= height;
      const pastHero = hero ? hero.getBoundingClientRect().bottom < height - 110 : true;
      const visible = y >= Math.min(480, height * 0.6) && pastHero && !nearFooter;
      anchor.hidden = !visible;
      circle.style.strokeDashoffset = String(100 * (1 - fraction));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, []);

  return (
    <a className="hj-return" href="#top" ref={link} hidden aria-label="Back to top">
      <svg className="hj-return-ring" viewBox="0 0 52 52" aria-hidden="true">
        <defs>
          <linearGradient id="hj-scroll-spectrum" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop stopColor="#44efff" />
            <stop offset="1" stopColor="#ab83ff" />
          </linearGradient>
        </defs>
        <circle cx="26" cy="26" r="24" stroke="#304552" />
        <circle ref={ring} cx="26" cy="26" r="24" pathLength="100"
          stroke="url(#hj-scroll-spectrum)" strokeDasharray="100" strokeLinecap="round" />
      </svg>
      <ArrowUp aria-hidden="true" size={21} />
    </a>
  );
}
