import Accordion from "../components/accordion";

export function Table({ fns }: { fns: Record<string, string[]> }) {
  return (
    <div className="notes-list">
      {Object.entries(fns).map(([level, filenames]) => (
        <Accordion key={level} title={`${level}00-level courses`}>
          <ul>
            {filenames.map((filename) => (
              <li key={filename}>
                <a href={`/docs/notes/${filename}`}>
                  {filename.replace(/\.pdf$/i, "").replace(/_/g, " ")}
                </a>
              </li>
            ))}
          </ul>
        </Accordion>
      ))}
    </div>
  );
}
