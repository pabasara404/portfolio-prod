import type { Project } from "../data";

export default function CaseStudy({ project }: { project: Project }) {
  return (
    <div className="os-scroll" style={{ padding: "22px 26px 26px", display: "flex", flexDirection: "column", gap: 14, maxHeight: 560, overflowY: "auto" }}>
      <div>
        <div className="os-mono" style={{ fontSize: 12, color: "#6D28D9" }}>{project.where}</div>
        <h2 className="os-display" style={{ margin: "4px 0 0", font: "700 28px/1.1 'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}>
          {project.title}
        </h2>
      </div>
      <section>
        <h3 style={{ margin: "0 0 4px", fontSize: 13, textTransform: "uppercase", letterSpacing: ".08em", color: "#5B21B6" }}>Problem</h3>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#3B3560" }}>{project.problem}</p>
      </section>
      <section>
        <h3 style={{ margin: "0 0 4px", fontSize: 13, textTransform: "uppercase", letterSpacing: ".08em", color: "#5B21B6" }}>What I built</h3>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 15, lineHeight: 1.6, color: "#3B3560" }}>
          {project.built.map((b) => <li key={b}>{b}</li>)}
        </ul>
      </section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {project.stack.map((s) => <span key={s} className="os-tag">{s}</span>)}
      </div>
    </div>
  );
}
