import { academics } from "@/data/academics";
import "./academic-details.css";

export default function AcademicDetails({ id }: { id: string }) {
  const degree = academics[id];
  if (!degree) return null;
  const {currentYear, publicCgpa, coursework, project} = degree;
  const years = [1, 2, 3, 4];
  return (
    <div className="degree-info">
      <div className="degree-heading">
        <strong>{currentYear === "Graduated" ? "Graduated" : `Year ${currentYear} of 4`}</strong>
        {publicCgpa !== undefined && <span>CGPA {publicCgpa.toFixed(2)}</span>}
      </div>
      <ol className="degree-years" aria-label="Academic years">
        {years.map(year => {
          const complete = currentYear === "Graduated" || year < currentYear;
          const active = year === currentYear;
          return (
            <li key={year} data-complete={complete} aria-current={active ? "step" : undefined}>
              Year {year}
              <span className="sr-only">{complete ? " completed" : active ? " in progress" : " upcoming"}</span>
            </li>
          );
        })}
      </ol>
      {project && (
        <div className="degree-project">
          <h4>College project · {project.name}</h4>
          <p>{project.description}</p>
        </div>
      )}
      {coursework.length > 0 && (
        <details>
          <summary>Relevant coursework</summary>
          <ul>{coursework.map(course => <li key={course}>{course}</li>)}</ul>
        </details>
      )}
    </div>
  );
}
