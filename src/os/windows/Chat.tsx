import { useEffect, useRef, useState, type FormEvent } from "react";
import { FALLBACK_ANSWER, QA_LIST } from "../data";

type Msg = { me: boolean; t: string };

function answer(question: string): string {
  const q = question.toLowerCase();
  let best = { score: 0, a: FALLBACK_ANSWER };
  for (const item of QA_LIST) {
    if (item.q.toLowerCase() === q) return item.a;
    const score = item.keys.filter((k) => q.includes(k)).length;
    if (score > best.score) best = { score, a: item.a };
  }
  return best.a;
}

export default function Chat() {
  const [msgs, setMsgs] = useState<Msg[]>([{ me: false, t: "Hi! I'm Pabasara's agent. What would you like to know?" }]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const ask = (q: string) => {
    if (!q.trim() || typing) return;
    setMsgs((m) => [...m, { me: true, t: q.trim() }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setMsgs((m) => [...m, { me: false, t: answer(q) }]);
      setTyping(false);
    }, 650);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(text);
    setText("");
  };

  return (
    <div className="os-fill" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10, fontSize: 14, lineHeight: 1.5 }}>
      <div ref={list} className="os-scroll os-grow" aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 220, overflowY: "auto" }}>
        {msgs.map((m, i) => <div key={i} className={`os-msg ${m.me ? "me" : "bot"}`}>{m.t}</div>)}
        {typing && <div className="os-msg bot os-typing" aria-label="typing"><span /><span /><span /></div>}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 4 }}>
        {QA_LIST.slice(0, 3).map((c) => (
          <button key={c.q} className="os-chip" onClick={() => ask(c.q)}>{c.q}</button>
        ))}
      </div>
      <form onSubmit={submit} style={{ display: "flex", gap: 8 }}>
        <input className="os-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask anything…" aria-label="Ask my agent" />
        <button className="os-btn primary" style={{ padding: "10px 14px" }} type="submit">Ask</button>
      </form>
    </div>
  );
}
