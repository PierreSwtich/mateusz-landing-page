import { Portrait } from "@/components/Portrait";
import { JmMark } from "@/components/JmMark";
import { Pole } from "@/components/Pole";

// The head of an inner page. Each kind of page has its own ground:
// night: his studio backdrop with the monogram; walnut: the same in the wood of his chair;
// pole: walnut with the pole and its wires; portrait: he stands in it;
// call: he stands beside "15 minut, 0 zł"; plain: paper, for articles and legal texts.
type Tone = "night" | "walnut" | "pole" | "portrait" | "call" | "plain";

export function PageHead({ title, lead, tone = "night", children }: { title: string; lead?: React.ReactNode; tone?: Tone; children?: React.ReactNode }) {
  const person = tone === "portrait" || tone === "call";
  return (
    <header className={`page-head page-head--${tone}`}>
      {(tone === "night" || tone === "walnut") && <JmMark className="page-head__mark" />}
      {tone === "pole" && <Pole className="page-head__pole" />}
      {person && <Portrait which="stoi" slot={tone === "call" ? "call" : "about"} priority position="50% 0%" />}
      {tone !== "plain" && tone !== "pole" && <div className="cut page-head__cut" />}
      <div className="page-head__text">
        {tone === "call" && (
          <p className="num">
            <b>15</b>
            <span>
              minut <em>0 zł</em>
            </span>
          </p>
        )}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
