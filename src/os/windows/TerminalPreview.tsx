import { useEffect, useRef, useState, type FormEvent } from "react";
import { commands } from "../../commands";

const SCRIPT: [string, string][] = [
  ["$ whoami", "#C4B5FD"],
  ["pabasara: ai engineer @ axonect", "#E9E6FF"],
  ["$ ls ~/skills", "#C4B5FD"],
  ["agents/  mcp/  rag/  evals/  hardware/", "#C4B5FD"],
  ["$ sudo hire pabasara", "#C4B5FD"],
  ["permission granted. opening linkedin…", "#DDD6FE"],
];

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

type Line = { cmd: string; out: string };

export default function TerminalPreview({ onFullscreen }: { onFullscreen: () => void }) {
  const [ready, setReady] = useState(reduced);
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ready) return;
    const t = setTimeout(() => setReady(true), (0.6 + SCRIPT.length * 0.8 + 0.4) * 1000);
    return () => clearTimeout(t);
  }, [ready]);
  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  const run = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    setInput("");
    if (!raw) return;
    const [cmd, ...args] = raw.split(/\s+/);
    if (["exit", "fullscreen", "terminal"].includes(cmd)) return onFullscreen();
    let out: string;
    if (cmd === "help") out = "try: whoami, about, skills, projects, experience, contact, sudo hire pabasara\ntype `fullscreen` for the full terminal.";
    else if (cmd === "logout") out = "nice try. this is a portfolio, not a prison.";
    else if (commands[cmd]) out = String(commands[cmd](args, localStorage.getItem("username") || "guest") ?? "");
    else out = `command not found: ${cmd}. try help`;
    if (out === "__CLEAR__") return setLines([]);
    setLines((l) => [...l, { cmd: raw, out }]);
  };

  return (
    <div
      ref={body}
      className="os-scroll"
      onClick={() => inputRef.current?.focus()}
      style={{ padding: "18px 20px 22px", font: "14px/1.7 'JetBrains Mono', monospace", display: "flex", flexDirection: "column", maxHeight: 330, overflowY: "auto", cursor: "text" }}
    >
      {SCRIPT.map(([t, c], i) => (
        <span key={i} className="os-ty" style={{ color: c, ["--w" as string]: `${t.length + 1}ch`, animationDelay: `${0.6 + i * 0.8}s` }}>{t}</span>
      ))}
      {lines.map((l, i) => (
        <div key={i}>
          <div style={{ color: "#C4B5FD" }}>$ {l.cmd}</div>
          <div className="os-term-out">{l.out}</div>
        </div>
      ))}
      {ready ? (
        <form onSubmit={run} style={{ display: "flex", gap: 8, color: "#C4B5FD" }}>
          <span>$</span>
          <input ref={inputRef} className="os-term-input" value={input} onChange={(e) => setInput(e.target.value)} aria-label="Terminal command" placeholder="type help" autoComplete="off" spellCheck={false} />
        </form>
      ) : (
        <span style={{ color: "#C4B5FD" }}>$ <span className="os-caret">█</span></span>
      )}
      <button
        onClick={onFullscreen}
        className="os-mono"
        style={{ alignSelf: "flex-start", marginTop: 12, background: "#1C1930", color: "#C4B5FD", border: "1px solid #2E2A4F", borderRadius: 8, padding: "6px 10px", fontSize: 12, cursor: "pointer" }}
      >
        open full terminal ↗
      </button>
    </div>
  );
}
