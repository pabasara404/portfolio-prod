import { useState } from "react";
import { PROFILE } from "../data";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };
  const row = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "12px 14px", borderRadius: 12, background: "#F5F3FF" } as const;
  return (
    <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10, fontSize: 14 }}>
      <p className="os-display" style={{ margin: "0 0 4px", font: "700 22px/1.2 'Space Grotesk', sans-serif" }}>Let's talk about agents.</p>
      <div style={row}>
        <a href={`mailto:${PROFILE.email}`} style={{ fontWeight: 600, overflowWrap: "anywhere" }}>{PROFILE.email}</a>
        <button className="os-chip" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
      </div>
      <a style={row} href={PROFILE.linkedin} target="_blank" rel="noreferrer"><span style={{ fontWeight: 600 }}>LinkedIn</span><span aria-hidden>↗</span></a>
      <a style={row} href={PROFILE.github} target="_blank" rel="noreferrer"><span style={{ fontWeight: 600 }}>GitHub</span><span aria-hidden>↗</span></a>
    </div>
  );
}
