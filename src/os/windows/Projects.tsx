import { PROJECTS, type Project } from "../data";

export default function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <div className="os-proj-grid os-scroll" style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 14, maxHeight: "var(--proj-h, none)", overflowY: "auto" }}>
      {PROJECTS.map((p) => (
        <button key={p.id} className="os-file" style={{ background: p.tint.bg }} onClick={() => onOpen(p)}>
          <span className="os-folder" style={{ background: p.tint.icon }} />
          <span className="os-display" style={{ font: "700 16px/1.2 'Space Grotesk', sans-serif" }}>{p.title}</span>
          <span style={{ fontSize: 13, lineHeight: 1.5, color: "#3B3560" }}>{p.summary}</span>
        </button>
      ))}
    </div>
  );
}
