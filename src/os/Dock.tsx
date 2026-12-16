import { PROFILE } from "./data";

export type DockItem = { id: string; label: string; icon: string; bg: string; fg: string; open: boolean; onClick: () => void };

export default function Dock({ items }: { items: DockItem[] }) {
  return (
    <nav className="os-dock" aria-label="Dock">
      {items.map((d) => (
        <button key={d.id} className="os-dk" onClick={d.onClick} aria-label={d.label}>
          <span className="os-dk-tip">{d.label}</span>
          <span className="os-dk-icon" style={{ background: d.bg, color: d.fg }}>{d.icon}</span>
          <span className="os-dk-dot" style={{ background: d.open ? "#1F1A3D" : "transparent" }} />
        </button>
      ))}
      <a className="os-dk" href={PROFILE.cvUrl} download={PROFILE.cvFileName} aria-label="Download CV">
        <span className="os-dk-tip">Download CV</span>
        <span className="os-dk-icon" style={{ background: "#E9D5FF", color: "#5B21B6" }}>CV</span>
        <span className="os-dk-dot" />
      </a>
    </nav>
  );
}
