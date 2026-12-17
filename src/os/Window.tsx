import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";

type Props = {
  title: string;
  x: number;
  y: number;
  width: number;
  z: number;
  dark?: boolean;
  delay?: number;
  compact: boolean;
  scale: number;
  onFocus: () => void;
  onClose: () => void;
  onMove: (x: number, y: number) => void;
  maximized?: { x: number; y: number; w: number; h: number } | null;
  onToggleMax?: () => void;
  children: ReactNode;
  id?: string;
};

const STAGE_W = 1440;
const STAGE_H = 900;

export default function Window({
  title, x, y, width, z, dark, delay = 0, compact, scale, onFocus, onClose, onMove, maximized, onToggleMax, children, id,
}: Props) {
  const drag = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const lastDown = useRef(0);
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (compact || (e.target as HTMLElement).closest("button")) return;
    // Double-click on the title bar toggles maximise.
    const now = e.timeStamp;
    if (now - lastDown.current < 350) {
      lastDown.current = 0;
      onToggleMax?.();
      return;
    }
    lastDown.current = now;
    if (maximized) return;
    drag.current = { px: e.clientX, py: e.clientY, x, y };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const nx = d.x + (e.clientX - d.px) / scale;
    const ny = d.y + (e.clientY - d.py) / scale;
    onMove(Math.min(Math.max(nx, -width + 120), STAGE_W - 120), Math.min(Math.max(ny, 40), STAGE_H - 80));
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  const style: CSSProperties = compact
    ? {}
    : maximized
      ? { left: maximized.x, top: maximized.y, width: maximized.w, height: maximized.h, zIndex: z, animationDelay: "0s" }
      : { left: x, top: y, width, zIndex: z, animationDelay: `${delay}s` };
  const canMax = !compact && !!onToggleMax;

  return (
    <section
      id={id}
      className={`os-win${dark ? " dark" : ""}${compact || maximized ? "" : " draggable"}${dragging ? " dragging" : ""}${maximized ? " max" : ""}`}
      style={style}
      onPointerDownCapture={onFocus}
      aria-label={title}
    >
      <div
        className="os-bar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        // Clicking the lights keeps focus where it was (e.g. the terminal prompt).
        onMouseDown={(e) => { if ((e.target as HTMLElement).closest("button")) e.preventDefault(); }}
      >
        <button className="os-dot" style={{ background: "#A78BFA" }} onClick={onClose} aria-label={`Close ${title}`}>
          <span>×</span>
        </button>
        <button className="os-dot" style={{ background: "#C4B5FD" }} onClick={onClose} aria-label={`Minimise ${title}`}>
          <span>−</span>
        </button>
        {canMax ? (
          <button className="os-dot" style={{ background: "#DDD6FE" }} onClick={onToggleMax} aria-label={`${maximized ? "Restore" : "Maximise"} ${title}`}>
            <span>{maximized ? "↙" : "+"}</span>
          </button>
        ) : (
          <span className="os-dot" style={{ background: "#DDD6FE" }} />
        )}
        <span style={{ marginLeft: 8, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</span>
      </div>
      {children}
    </section>
  );
}
