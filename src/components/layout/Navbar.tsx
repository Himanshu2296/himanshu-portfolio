"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = ["About", "Projects", "Resume", "Blog"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    function update() {
      let id = "top";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 120) id = section.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2)
        id = "contact";
      setActive(id);
      setScrolled(window.scrollY > 24);
    }
    function dismiss(event: PointerEvent) {
      if (!bar.current?.contains(event.target as Node)) setOpen(false);
    }
    function resize() {
      if (window.innerWidth >= 768) setOpen(false);
      update();
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);

  return (
    <header ref={bar} className="hj-bar" data-scrolled={scrolled}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <a href="#top" aria-label="Himanshu Jaiswal, home" onClick={() => setOpen(false)}>
        <svg width="46" height="32" viewBox="0 0 46 32" aria-hidden="true">
          <path d="M6 5v22M19 5v22M6 16h13M27 5h10v15q0 10-11 5" fill="none" stroke="currentColor" strokeWidth="4"/>
          <circle cx="43" cy="25" r="2.5" fill="var(--primary)"/>
        </svg>
      </a>
      <button type="button" ref={toggle} className="hj-menu" aria-expanded={open}
        aria-controls="primary-links" aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}>
        {open ? <X size={21}/> : <Menu size={21}/>}
      </button>
      <nav id="primary-links" aria-label="Primary" data-open={open}>
        {links.map(label => {
          const id = label.toLowerCase();
          return <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
            onClick={() => setOpen(false)}>{label}</a>;
        })}
      </nav>
      <a href="#contact" className="action-link text-primary" onClick={() => setOpen(false)}
        aria-current={active === "contact" ? "location" : undefined}>
        Let&apos;s talk <ArrowUpRight aria-hidden="true"/>
      </a>
    </header>
  );
}
