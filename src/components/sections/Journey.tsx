import Milestones from "./Milestones";
import InternshipDetails from "./InternshipDetails";
import AcademicDetails from "./AcademicDetails";
import { Award, Briefcase, Cpu, GraduationCap } from "lucide-react";
import { journey } from "@/data/journey";
import Timeline from "./Timeline";
import "./journey.css";

const icons = {
  Education: GraduationCap,
  Internship: Briefcase,
  "Personal project": Cpu,
  Activity: Award,
};

export default function Journey() {
  const entries = journey.filter(entry => entry.visible);
  const cards = <Milestones timelineIds={entries.map(entry => entry.id)} />;
  if (!entries.length) return cards;

  return (
    <>
      <Timeline>
        {entries.map(entry => {
          const Icon = icons[entry.kind];
          return (
            <li className="jt-entry" data-kind={entry.kind} key={entry.id}>
              <div className="jt-node" aria-hidden="true"><Icon size={20} /></div>
              {entry.period && <span className="jt-date">{entry.period}</span>}
              <article className="jt-card">
                {entry.kind === "Internship" ? (
                  <InternshipDetails entry={entry} />
                ) : (
                  <>
                    <p className="jt-kind">{entry.kind}</p>
                    <h3>{entry.title}</h3>
                    {entry.organization && <p className="jt-org">{entry.organization}</p>}
                    {entry.summary && <p className="jt-summary">{entry.summary}</p>}
                  </>
                )}
                {entry.kind === "Education" && <AcademicDetails id={entry.id} />}
                {!!entry.highlights?.length && (
                  <ul>{entry.highlights.map(item => <li key={item}>{item}</li>)}</ul>
                )}
              </article>
            </li>
          );
        })}
      </Timeline>
      {cards}
    </>
  );
}
