import { stages, billing } from "@/content/process";

// The four stages, climbing the edge of the light. A real ordered list; the big numerals are decorative.
export function StageList() {
  return (
    <ol className="stages__list">
      {stages.map((s, i) => (
        <li key={s.n} style={{ "--i": i } as React.CSSProperties}>
          <b aria-hidden="true">{s.n}</b>
          <div>
            <h3>{s.title}</h3>
            <p className="stages__line">{s.line}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Billing() {
  return (
    <div className="bill">
      {billing.map((b) => (
        <div key={b.title}>
          <h3>{b.title}</h3>
          <p className="stages__line">{b.line}</p>
        </div>
      ))}
    </div>
  );
}
