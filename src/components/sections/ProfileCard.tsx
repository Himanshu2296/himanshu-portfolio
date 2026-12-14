"use client";

import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { PointerEvent } from "react";
import "./profile-card.css";

type Props = { name: string; github: string; linkedin?: string };

function reset(card: HTMLElement) {
  for (const key of ["--pitch", "--yaw", "--light-x", "--light-y"]) {
    card.style.removeProperty(key);
  }
}

function tilt(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  if (event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches ||
      document.querySelector('#top[data-still="true"]')) {
    reset(card);
    return;
  }
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  card.style.setProperty("--pitch", (0.5 - y) * 7 + "deg");
  card.style.setProperty("--yaw", (x - 0.5) * 9 + "deg");
  card.style.setProperty("--light-x", x * 100 + "%");
  card.style.setProperty("--light-y", y * 100 + "%");
}

export default function ProfileCard({ name, github, linkedin }: Props) {
  const links = [
    { title: "GitHub", url: github },
    { title: "LinkedIn", url: linkedin?.trim() },
    { title: "X", url: "https://x.com/himanshu2tech" },
  ];
  return (
    <article className="hj-profile" aria-label={name + " profile"}
      onPointerMove={tilt}
      onPointerLeave={event => reset(event.currentTarget)}
      onPointerCancel={event => reset(event.currentTarget)}>
      <div className="hj-surface">
        <div className="hj-portrait">
          <Image src="/images/himanshu-profile.webp" alt={name}
            fill sizes="(max-width: 480px) 90vw, 410px"
            style={{objectFit:"cover",objectPosition:"50% 24%"}} />
          <div className="hj-identity">
            <h3>{name}</h3>
            <p>AI &amp; ML Developer</p>
          </div>
        </div>
        <div className="hj-location">
          <MapPin size={15} aria-hidden="true"/> Lucknow, India
        </div>
        <div className="hj-socials">
          {links.map(({title,url}) => url && (
            <a key={title} href={url} target="_blank" rel="noopener noreferrer"
              aria-label={name + " on " + title}>
              {title}<ArrowUpRight size={14} aria-hidden="true"/>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
