import { ABOUT, PROFILE } from "../data";

export default function About({ onSayHi }: { onSayHi: () => void }) {
  return (
    <div style={{ padding: "24px 26px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
      <h1 className="os-display" style={{ margin: 0, font: "700 40px/1.05 'Space Grotesk', sans-serif", letterSpacing: "-0.03em" }}>
        {ABOUT.headline[0]}
        <br />
        <span style={{ color: "#6D28D9" }}>{ABOUT.headline[1]}</span>
      </h1>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: "#3B3560" }}>{ABOUT.intro}</p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <a className="os-btn primary" href={PROFILE.cvUrl} download={PROFILE.cvFileName}>Download CV</a>
        <button className="os-btn soft" onClick={onSayHi}>Say hi</button>
      </div>
    </div>
  );
}
