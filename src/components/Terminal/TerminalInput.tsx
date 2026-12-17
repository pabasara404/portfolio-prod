import { useEffect, useRef, useState } from "react";

interface TerminalInputProps {
    onCommand: (input: string) => void;
    inputRef?: React.RefObject<HTMLInputElement | null>;
    history: string[];
    commands: string[];
    autoFocus?: boolean;
}

const TerminalInput = ({
                           onCommand,
                           inputRef,
                           history,
                           commands,
                           autoFocus = true
                       }: TerminalInputProps) => {
    const internalRef = useRef<HTMLInputElement>(null);
    const ref = inputRef || internalRef;

    const [input, setInput] = useState("");
    const [historyIndex, setHistoryIndex] = useState<number | null>(null);
    const [tabMatches, setTabMatches] = useState<string[]>([]);
    const [tabIndex, setTabIndex] = useState(0);

    useEffect(() => {
        if (autoFocus) ref.current?.focus({ preventScroll: true });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        // ENTER
        if (e.key === "Enter") {
            if (!input.trim()) return;
            onCommand(input);
            setInput("");
            setHistoryIndex(null);
            setTabMatches([]);
            return;
        }

        // ARROW UP (history)
        if (e.key === "ArrowUp") {
            e.preventDefault();
            const cmds = history.filter(h => h.includes("$"));
            if (!cmds.length) return;

            const idx =
                historyIndex === null
                    ? cmds.length - 1
                    : Math.max(0, historyIndex - 1);

            setHistoryIndex(idx);
            setInput(cmds[idx].split("$ ").pop() || "");
            return;
        }

        // ARROW DOWN (history)
        if (e.key === "ArrowDown") {
            e.preventDefault();
            const cmds = history.filter(h => h.includes("$"));
            if (!cmds.length || historyIndex === null) return;

            const idx = historyIndex + 1;
            if (idx >= cmds.length) {
                setHistoryIndex(null);
                setInput("");
            } else {
                setHistoryIndex(idx);
                setInput(cmds[idx].split("$ ").pop() || "");
            }
            return;
        }

        // TAB (autocomplete)
        if (e.key === "Tab") {
            e.preventDefault();

            const current = input.trim();
            if (!current) return;

            const parts = current.split(" ");
            const base = parts[0];

            let matches = tabMatches;
            if (!matches.length) {
                matches = commands.filter(c => c.startsWith(base));
                setTabMatches(matches);
                setTabIndex(0);
            }

            if (!matches.length) return;

            const next = matches[tabIndex % matches.length];
            setTabIndex(tabIndex + 1);
            setInput(next + " ");
        }
    };

    return (
        <div className="inline-flex relative w-full">
            <span>{input}</span>
            <span className="cursor" />
            <input
                ref={ref}
                type="text"
                value={input}
                onChange={(e) => {
                    setInput(e.target.value);
                    setTabMatches([]);
                }}
                onKeyDown={handleKeyDown}
                className="absolute opacity-0 pointer-events-none"
            />
        </div>
    );
};

export default TerminalInput;
