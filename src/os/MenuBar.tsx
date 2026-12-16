import { useEffect, useState } from "react";
import { PROFILE } from "./data";

type Props = {
  onAbout: () => void;
  onProjects: () => void;
  onContact: () => void;
  onTerminal: () => void;
};

function useClock(timeZone: string) {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit", timeZone }).format(new Date());
  const [now, setNow] = useState(fmt);
  useEffect(() => {
    const t = setInterval(() => setNow(fmt()), 15_000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);
  return now;
}

export default function MenuBar({ onAbout, onProjects, onContact, onTerminal }: Props) {
  const time = useClock(PROFILE.timeZone);
  return (
    <header className="os-menubar">
      <nav style={{ display: "flex", gap: 6, alignItems: "center" }} aria-label="Main">
        <button onClick={onAbout} style={{ fontWeight: 700 }}>◆ pabasaraOS</button>
        <button onClick={onProjects}>Projects</button>
        <button onClick={onContact} className="os-hide-sm">Contact</button>
        <button onClick={onTerminal}>Terminal</button>
      </nav>
      <div className="os-mono" style={{ display: "flex", gap: 18, alignItems: "center", fontSize: 12 }}>
        {PROFILE.openToWork && <span style={{ color: "#6D28D9" }}>● open to work</span>}
        <span className="os-hide-sm">{time} · {PROFILE.location}</span>
      </div>
    </header>
  );
}
