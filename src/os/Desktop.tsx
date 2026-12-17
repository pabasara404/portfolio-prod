import { useEffect, useState, type ReactNode } from "react";
import "./os.css";
import Window from "./Window";
import MenuBar from "./MenuBar";
import Dock, { type DockItem } from "./Dock";
import About from "./windows/About";
import Projects from "./windows/Projects";
import CaseStudy from "./windows/CaseStudy";
import Chat from "./windows/Chat";
import Contact from "./windows/Contact";
import Terminal from "../components/Terminal/Terminal";
import { PROJECTS, type Project } from "./data";

type WinId = "about" | "term" | "proj" | "chat" | "case" | "contact";
type WinState = { open: boolean; x: number; y: number; w: number };

// Positions are in the 1440x900 design space; the stage is scaled to the screen.
const INITIAL: Record<WinId, WinState> = {
  about: { open: true, x: 70, y: 72, w: 470 },
  term: { open: true, x: 570, y: 96, w: 530 },
  proj: { open: true, x: 130, y: 436, w: 660 },
  chat: { open: true, x: 870, y: 390, w: 400 },
  case: { open: false, x: 360, y: 120, w: 560 },
  contact: { open: false, x: 520, y: 240, w: 420 },
};
// Phone order: most important first.
const COMPACT_ORDER: WinId[] = ["about", "chat", "case", "proj", "contact", "term"];

function useViewport() {
  const get = () => ({ w: window.innerWidth, h: window.innerHeight });
  const [vp, setVp] = useState(get);
  useEffect(() => {
    const on = () => setVp(get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return vp;
}

export default function Desktop() {
  const vp = useViewport();
  const compact = vp.w < 900 || vp.h < 560;
  const scale = Math.min(vp.w / 1440, vp.h / 900);

  const [wins, setWins] = useState(INITIAL);
  const [order, setOrder] = useState<WinId[]>(["proj", "about", "term", "chat"]);
  const [project, setProject] = useState<Project>(PROJECTS[0]);
  // Visiting /#terminal opens straight into a maximised terminal.
  const [maxed, setMaxed] = useState<WinId | null>(() => (window.location.hash === "#terminal" ? "term" : null));

  // A maximised window fills the screen between the menubar and the dock.
  // The stage is scaled, so convert screen pixels into stage coordinates.
  const offX = (vp.w - 1440 * scale) / 2;
  const offY = (vp.h - 900 * scale) / 2;
  const maxRect = {
    x: (12 - offX) / scale,
    y: (46 - offY) / scale,
    w: (vp.w - 24) / scale,
    h: Math.max(200, vp.h - 46 - 112) / scale,
  };

  const focus = (id: WinId) => setOrder((o) => (o[o.length - 1] === id ? o : [...o.filter((x) => x !== id), id]));
  const patch = (id: WinId, p: Partial<WinState>) => setWins((w) => ({ ...w, [id]: { ...w[id], ...p } }));
  const open = (id: WinId) => {
    patch(id, { open: true });
    focus(id);
    if (compact) requestAnimationFrame(() => document.getElementById(`win-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const close = (id: WinId) => {
    patch(id, { open: false });
    if (maxed === id) setMaxed(null);
  };
  const toggleMax = (id: WinId) => {
    setMaxed((m) => (m === id ? null : id));
    focus(id);
  };
  const openTerminal = () => {
    open("term");
    if (!compact) setMaxed("term");
  };

  const openProject = (p: Project) => {
    setProject(p);
    open("case");
  };

  const contents: Record<WinId, { title: string; dark?: boolean; delay: number; body: ReactNode }> = {
    about: { title: "about_me.md", delay: 0, body: <About onSayHi={() => open("contact")} /> },
    term: { title: "guest@pabasaraOS: ~", dark: true, delay: 0.1, body: <div className="os-term-body"><Terminal embedded autoFocus={!compact} /></div> },
    proj: { title: "~/projects", delay: 0.2, body: <Projects onOpen={openProject} /> },
    chat: { title: "ask-my-agent.app", delay: 0.3, body: <Chat /> },
    case: { title: `~/projects/${project.id}.md`, delay: 0, body: <CaseStudy key={project.id} project={project} /> },
    contact: { title: "say_hi.sh", delay: 0, body: <Contact /> },
  };

  const ids = compact ? COMPACT_ORDER : (Object.keys(INITIAL) as WinId[]);
  const windows = ids
    .filter((id) => wins[id].open)
    .map((id) => {
      const c = contents[id];
      const s = wins[id];
      const zi = order.indexOf(id);
      return (
        <Window
          key={id}
          id={`win-${id}`}
          title={c.title}
          dark={c.dark}
          delay={c.delay}
          x={s.x}
          y={s.y}
          width={s.w}
          z={10 + (zi < 0 ? 0 : zi)}
          compact={compact}
          scale={scale}
          onFocus={() => focus(id)}
          onClose={() => close(id)}
          onMove={(x, y) => patch(id, { x, y })}
          maximized={!compact && maxed === id ? maxRect : null}
          onToggleMax={() => toggleMax(id)}
        >
          {c.body}
        </Window>
      );
    });

  const note = (
    <aside className="os-note" style={compact ? undefined : { right: 64, top: 70, zIndex: 2 }}>
      Note to recruiters: try <b>sudo hire pabasara</b> in the terminal.
    </aside>
  );

  const dock: DockItem[] = [
    { id: "about", label: "About me", icon: "Hi", bg: "#C4B5FD", fg: "#2E1065" },
    { id: "proj", label: "Projects", icon: "▤", bg: "#DDD6FE", fg: "#4C1D95" },
    { id: "term", label: "Terminal", icon: ">_", bg: "#1F1A3D", fg: "#C4B5FD" },
    { id: "chat", label: "Ask my agent", icon: "✦", bg: "#EDE9FE", fg: "#5B21B6" },
  ].map((d) => ({ ...d, open: wins[d.id as WinId].open, onClick: () => open(d.id as WinId) }));

  const blobs = (
    <>
      <div aria-hidden className="os-blob" style={{ width: 520, height: 520, left: compact ? "-20%" : 520, top: compact ? "30%" : 260, background: "#C4B5FD", filter: "blur(90px)", opacity: 0.55 }} />
      <div aria-hidden className="os-blob" style={{ width: 380, height: 380, right: compact ? "-20%" : 60, top: compact ? "65%" : 520, background: "#DDD6FE", filter: "blur(80px)", opacity: 0.5, animationDuration: "11s", animationDirection: "reverse" }} />
    </>
  );

  const menubar = (
    <MenuBar onAbout={() => open("about")} onProjects={() => open("proj")} onContact={() => open("contact")} onTerminal={openTerminal} />
  );

  if (compact) {
    return (
      <div className="os-root compact">
        {blobs}
        {menubar}
        <main className="os-stack">
          {windows.slice(0, 1)}
          {note}
          {windows.slice(1)}
        </main>
        <Dock items={dock} />
      </div>
    );
  }

  return (
    <div className="os-root">
      {menubar}
      <main className="os-stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {blobs}
        {note}
        {windows}
      </main>
      <Dock items={dock} />
    </div>
  );
}
