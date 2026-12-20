import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowUpRight, Award, BookOpen, GraduationCap } from "lucide-react";
import { displayedMilestones } from "@/data/milestones";
import "./milestones.css";

const icons = {
  Certificate: Award,
  "Course completion": BookOpen,
  "Academic activity": GraduationCap,
};

function certificatePath(name?: string) {
  if (!name || !/^[\w-][\w.-]*\.pdf$/i.test(name)) return;
  if (existsSync(join(process.cwd(), "public", "certificates", name))) {
    return "/certificates/" + name;
  }
}

function verificationLink(value?: string) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch { return; }
}

export default function Milestones({ timelineIds }: { timelineIds: string[] }) {
  const items = displayedMilestones(timelineIds);
  if (!items.length) return null;
  return (
    <div id="achievements" role="region" aria-labelledby="milestones-heading">
      <h3 id="milestones-heading">Certificates &amp; activities</h3>
      <ul className="hj-milestones">
        {items.map(item => {
          const Icon = icons[item.kind];
          const file = certificatePath(item.pdf);
          const link = verificationLink(item.verificationUrl);
          return (
            <li key={item.id} data-kind={item.kind}>
              <div className="ms-type"><Icon size={20} aria-hidden="true"/>{item.kind}</div>
              <h4>{item.title}</h4>
              <p>{item.organization}{item.date && <> · {item.date}</>}</p>
              {item.note && <p className="ms-note">{item.note}</p>}
              {(file || link) && (
                <div className="ms-links">
                  {link && <a href={link} target="_blank" rel="noopener noreferrer"
                    aria-label={`Verify credential for ${item.title}`}>Verify credential <ArrowUpRight aria-hidden="true"/></a>}
                  {file && <a href={file} target="_blank" rel="noopener noreferrer"
                    aria-label={`View PDF for ${item.title}`}>View PDF <ArrowUpRight aria-hidden="true"/></a>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
