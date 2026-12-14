"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Download, Mail } from "lucide-react";
import "./contact-panel.css";

type Props = {
  email: string;
  available: boolean;
  resume: boolean;
  links: { title: string; url: string }[];
};

export default function ContactPanel({email, available, resume, links}: Props) {
  const [notice, setNotice] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setNotice("Email address copied.");
    } catch {
      setNotice("Select the email address above to copy it manually.");
    }
  }

  return (
    <section className="container-custom section-padding" id="contact" aria-labelledby="connect-title">
      <div className="hj-connect">
        <div>
          <p className="section-label">{available ? "Open to internships" : "Contact"}</p>
          <h2 id="connect-title">{available ? "Let’s work together." : "Keep in touch."}</h2>
          <p>{available
            ? "I’m looking for AI and machine learning internships and collaborators interested in local language models or computer vision."
            : "Follow my work in local language models and computer vision."}</p>
          {email && <div className="hj-address">
            <a href={"mailto:" + email + "?subject=Portfolio%20enquiry"}><Mail size={17}/>{email}</a>
            <button type="button" onClick={copyEmail}><Copy size={15}/> Copy email</button>
          </div>}
          <div role="status">{notice}</div>
          {resume && <a className="hj-download" href="/resume.pdf" download>
            <Download size={16}/> Download résumé
          </a>}
        </div>
        <nav aria-label="Professional profiles">
          {links.map(({title,url}) => (
            <a key={title} href={url} target="_blank" rel="noopener noreferrer">
              {title}<ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
