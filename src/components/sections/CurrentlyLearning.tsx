import { learning } from "@/data/learning";
import { Check, ChevronDown, Circle } from "lucide-react";
import "./learning.css";

export default function CurrentlyLearning() {
  return (
    <div id="learning" role="region" aria-labelledby="learning-title">
      <h3 id="learning-title">Currently learning</h3>
      <p className="learn-hint">Open a topic to see the milestones behind each project.</p>
      <div className="learn-grid">
        {learning.map(({ title, goal, steps }) => {
          const done = steps.filter(([, complete]) => complete).length;
          const total = steps.length;
          const status = done === 0 ? "Planned" : done === total ? "Complete" : "In progress";
          return (
            <details key={title} className="learn-card" data-state={status}>
              <summary>
                <span className="learn-meta">
                  <span>{status}</span>
                  <span>{done} / {total} <ChevronDown size={17} aria-hidden="true" /></span>
                </span>
                <strong>{title}</strong>
                <span className="learn-goal">{goal}</span>
                <span className="learn-track" aria-hidden="true">
                  {steps.map(([label, complete]) => <i key={label} data-done={complete} />)}
                </span>
              </summary>
              <ol>
                {steps.map(([label, complete]) => (
                  <li key={label} data-done={complete}>
                    {complete ? <Check size={16} aria-hidden="true" /> : <Circle size={12} aria-hidden="true" />}
                    <span><span className="sr-only">{complete ? "Completed. " : "Pending. "}</span>{label}</span>
                  </li>
                ))}
              </ol>
            </details>
          );
        })}
      </div>
    </div>
  );
}
