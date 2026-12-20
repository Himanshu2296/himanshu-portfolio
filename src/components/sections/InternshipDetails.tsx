import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowUpRight, Briefcase } from "lucide-react";
import type { JourneyEntry } from "@/data/journey";
import { internships } from "@/data/internships";
import "./internship.css";

export default function InternshipDetails({ entry }: { entry: JourneyEntry }) {
  const data = internships[entry.id];
  const cert = data?.certificate;
  const showCert = cert && (cert.startsWith("https://") ||
    (/^\/certificates\/[\w.-]+\.pdf$/i.test(cert) &&
      existsSync(join(process.cwd(), "public", cert))));
  return (
    <div className="intern-panel">
      <div className="intern-brand">
        <span aria-hidden="true"><Briefcase size={18}/></span>
        <div>
          <p className="jt-kind">{entry.kind}</p>
          {entry.organization && <p className="intern-company">{entry.organization}</p>}
        </div>
      </div>
      <h3>{entry.title}</h3>
      {entry.summary && <p className="jt-summary">{entry.summary}</p>}
      {!!data?.responsibilities.length && (
        <div><h4>Responsibilities</h4>
          <ul>{data.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      )}
      {!!data?.contributions.length && (
        <div><h4>Project contributions</h4>
          {data.contributions.map(({project,work}) => (
            <p key={project} className="jt-summary"><strong>{project}</strong> · {work}</p>
          ))}
        </div>
      )}
      {!!data?.tools.length && (
        <ul className="intern-tools" aria-label="Tools used">
          {data.tools.map(tool => <li key={tool}>{tool}</li>)}
        </ul>
      )}
      {showCert && <a href={cert} target="_blank" rel="noopener noreferrer">
        View certificate <ArrowUpRight size={16} aria-hidden="true" />
      </a>}
    </div>
  );
}
