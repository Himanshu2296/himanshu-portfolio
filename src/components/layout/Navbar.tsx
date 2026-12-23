"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, UserRound, FolderOpen, FileText, BookOpen } from "lucide-react";

import DisplaySettings from "./DisplaySettings";
import { activeSection } from "./activeSection";
import "./active-navigation.css";

import "./mobile-navigation.css";

const icons = { About: UserRound, Projects: FolderOpen, Resume: FileText, Blog: BookOpen };
const links = Object.keys(icons) as (keyof typeof icons)[];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const targets = ["top", ...links.map(label => label.toLowerCase()), "contact"];
    const sections = targets.map(id => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    const nav = document.getElementById("primary-links");
    let frame = 0;
    let offset = 100;
    let margins: number[] = [];

    function update() {
      frame = 0;
      const distance = root.scrollHeight - window.innerHeight;
      const current = activeSection(sections.map((section, i) => ({
        id: section.id, top: section.getBoundingClientRect().top, margin: margins[i] ?? 0,
      })), offset, distance > 0 && window.scrollY >= distance - 2);
      const item = nav?.querySelector<HTMLAnchorElement>(`a[href="#${current}"]`);
      if (nav && item && window.innerWidth >= 768) {
        nav.style.setProperty("--hj-marker-x", item.offsetLeft + "px");
        nav.style.setProperty("--hj-marker-width", item.offsetWidth + "px");
      }
      setActive(current);
      setScrolled(window.scrollY > 24);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      offset = Math.max(parseFloat(getComputedStyle(root).scrollPaddingTop) || 0,
        (bar.current?.offsetHeight ?? 62) + 20);
      margins = sections.map(section => parseFloat(getComputedStyle(section).scrollMarginTop) || 0);
      schedule();
    }
    function closeMenu() {
      setOpen(false);
    }
    function resize() {
      if (window.innerWidth >= 768) setOpen(false);
      measure();
    }
    const observer = new ResizeObserver(measure);
    for (const node of [document.body, bar.current, nav, ...sections]) {
      if (node) observer.observe(node);
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pageshow", measure);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("hashchange", closeMenu);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pageshow", measure);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("hashchange", closeMenu);
    };
  }, []);

  function dismiss() {
    setOpen(false);
    toggle.current?.focus({ preventScroll: true });
  }

  return (
    <>
    <a className="hj-skip" href="#top">Skip to main content</a>
    <div className="hj-nav-shade" aria-hidden="true" data-open={open}
      onPointerDown={event => event.preventDefault()} onClick={dismiss} />
    <header ref={bar} className="hj-bar" data-scrolled={scrolled}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          dismiss();
        }
      }}>
      <a href="#top" aria-current={active === "top" ? "location" : undefined} aria-label="Himanshu Jaiswal, home" onClick={() => setOpen(false)}>
        <svg width="46" height="32" viewBox="0 0 46 32" aria-hidden="true">
          <path d="M6 5v22M19 5v22M6 16h13M27 5h10v15q0 10-11 5" fill="none" stroke="currentColor" strokeWidth="4"/>
          <circle cx="43" cy="25" r="2.5" fill="var(--primary)"/>
        </svg>
      </a>
      <DisplaySettings onOpen={() => setOpen(false)} />
      <button type="button" ref={toggle} className="hj-menu" aria-expanded={open}
        aria-controls="primary-links" aria-label={open ? "Close menu" : "Open menu"}
        onClick={event => { event.currentTarget.focus({ preventScroll: true }); setOpen(value => !value); }}>
        <span className="hj-burger" aria-hidden="true"><span/><span/><span/></span>
      </button>
      <nav id="primary-links" aria-label="Primary" data-open={open}>
        <span className="hj-nav-marker" aria-hidden="true" />
        {links.map(label => {
          const id = label.toLowerCase();
          const Icon = icons[label];
          return <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
            onClick={() => setOpen(false)}>
              <Icon className="hj-nav-icon" size={19} aria-hidden="true" />
              {label}
            </a>;
        })}
      </nav>
      <a href="#contact" className="action-link text-primary" onClick={() => setOpen(false)}
        aria-current={active === "contact" ? "location" : undefined}>
        Let&apos;s talk <ArrowUpRight aria-hidden="true"/>
      </a>
    </header>
    </>
  );
}
