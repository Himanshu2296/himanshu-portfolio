import { ArrowUpRight, ArrowUp, Cloud, Download, Globe } from "lucide-react";
import ContactActions from "./ContactActions";
import "./contact-panel.css";

type Props = {
  email: string;
  available: boolean;
  resume: boolean;
  links: { title: string; url: string }[];
};

function ProfileIcon({ title }: { title: string }) {
  if (title === "AWS Builder") return <Cloud aria-hidden="true" />;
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

export default function ContactPanel({ email, available, resume, links }: Props) {
  const showProfiles = links.length > 0;
  return (
    <section className="container-custom section-padding" id="contact" aria-labelledby="connect-title">
      <div className="hj-connect">
        <div className="hj-invite">
          <p className="hj-availability" data-open={available}>
            {available ? "Open to internships" : "Contact"}
          </p>
          <h2 id="connect-title" className="font-heading">
            {available ? "Let’s work " : "Keep in "}<span>{available ? "together." : "touch."}</span>
          </h2>
          <p>{available
            ? "I’m looking for an AI or machine learning internship where I can build tools with Python, computer vision or local language models."
            : "I’m happy to discuss my projects and articles on computer vision and local language models."}</p>
          <ContactActions email={email} available={available} />
        </div>
        <div className="hj-contact-side">
          <div className="hj-resources">
            <h3>{available && resume ? "For recruiters" : "Explore my work"}</h3>
            {resume && <a className="hj-download" href="/resume.pdf" download>
              Download résumé <Download size={18} aria-hidden="true"/>
            </a>}
            <a href="#projects">View projects <ArrowUp size={18} aria-hidden="true"/></a>
          </div>
          {showProfiles && <nav aria-label="Professional profiles">
            <h3>Find me online</h3>
            {links.map(({ title, url }) => (
              <a key={title} href={url} target="_blank" rel="noopener noreferrer">
                <ProfileIcon title={title}/>{title}<ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </nav>}
        </div>
      </div>
    </section>
  );
}
