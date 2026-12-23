"use client";

import { useState } from "react";
import { Globe, Mail } from "lucide-react";
import "./footer-socials.css";

function ProfileIcon({ title }: { title: string }) {
  if (title === "Email") return <Mail aria-hidden="true" />;
  if (title === "Kaggle") return (
    <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" aria-hidden="true">
      <path d="M6 2v20M18 8 6 15m5-3 7 10"/>
    </svg>
  );
  if (title === "AWS Builder") return (
    <svg viewBox="0 0 32 24" fill="currentColor" aria-hidden="true">
      <text x="1" y="14" fontFamily="Arial,sans-serif" fontWeight="bold" fontSize="16">aws</text>
      <path d="M3 17Q16 25 29 17L26 17M29 17l-1 3" fill="none" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  );
  if (title === "GitHub") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M9 22v-3c-4 1-4-2-6-3m12 6v-4q0-1.5-1-2c4-.5 7-2 7-7q0-2-2-4 1-2 0-4-2 0-4 2a12 12 0 0 0-6 0Q7 1 5 1q-1 2 0 4-2 2-2 4c0 5 3 6.5 7 7q-1 .5-1 2v1"/>
    </svg>
  );
  if (title === "LinkedIn") return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="5" cy="5" r="2.2"/><path d="M3 9h4v12H3zM10 9h4v1.6C16 7 22 8 22 14v7h-4v-7c0-3-4-3-4 0v7h-4Z"/>
    </svg>
  );
  if (title === "X") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M3 3h5l13 18h-5ZM20 3l-7 8M11 13l-7 8"/>
    </svg>
  );
  return <Globe aria-hidden="true" />;
}

type Props = { links: { title: string; url: string }[] };

export default function FooterSocials({ links }: Props) {
  const [active, setActive] = useState("");
  return (
    <ul className="hj-profiles" aria-label="Connect with Himanshu">
      {links.map(({ title, url }, index) => {
        const mail = title === "Email";
        const id = "hj-profile-tip-" + index;
        return (
          <li key={title}
            onPointerEnter={event => { if (event.pointerType === "mouse") setActive(title); }}
            onPointerLeave={() => setActive("")}>
            <a href={url} target={mail ? undefined : "_blank"}
              rel={mail ? undefined : "noopener noreferrer"}
              aria-describedby={id}
              onFocus={() => setActive(title)} onBlur={() => setActive("")}
              onKeyDown={event => { if (event.key === "Escape") setActive(""); }}>
              <ProfileIcon title={title} />
              {title}
            </a>
            <span role="tooltip" id={id} hidden={active !== title}>
              {mail ? "Open email app" : "Open in new tab"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
