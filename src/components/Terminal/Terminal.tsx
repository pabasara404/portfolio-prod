import { useState, useEffect, useRef } from "react";
import Prompt from "./Prompt";
import TerminalInput from "./TerminalInput";
import { commands } from "../../commands";
import "../../styles/terminal.css";
import {useTypeAnimation} from "../../hooks/useTypeAnimation.ts";
import AnimatedOutput from "./AnimatedOutput";
import {ERROR_ART, FORK_BOMBS, KITTY_ART} from "../../utils/constants";
import MobileCommandBar from "./MobileCommandBar";
import { isMobile } from "../../utils/isMobile";
import forkbomb from "../../commands/forkbomb.ts";

interface TerminalProps {
    /** Render inside a desktop window instead of full screen. */
    embedded?: boolean;
    /** Focus the prompt on load (off on phones so the keyboard stays closed). */
    autoFocus?: boolean;
}

const Terminal = ({ embedded = false, autoFocus = true }: TerminalProps) => {
    const bootLines = [
        "Initializing portfolio system...",
        "Loading kernel modules...",
        "Mounting /dev/portfolio...",
        "Starting web services...",
        "System ready.",
        "",
        KITTY_ART,
        "Welcome to Pabasara's Portfolio Terminal. Which will question your choices for clicking this link. If you are non technical person it's totally fine you can visit my linkedin from [here](https://www.linkedin.com/in/pabasara-sewwandi-kurera-475908210/). Or else try this. It's easy to navigate.  if you are a expert in linux just tweak around you might find easter eggs. Go on and try this different experience and let me know if anything need to be added or if you want to hire me ;)",
        "==================================================================================================================================================================================================",
        "Please enter your username to login:",
    ];

    const storedName = localStorage.getItem("username");
    const [username, setUsername] = useState<string | null>(localStorage.getItem("username"));
    const [isAskingName, setAskingName] = useState<boolean>(!localStorage.getItem("username"));
    const inputRef = useRef<HTMLInputElement>(null);


    const shouldAnimate = !storedName;
    const { displayedLines, isDone } = useTypeAnimation(
        shouldAnimate ? bootLines : [],
        400,
        2
    );

    const [history, setHistory] = useState<string[]>(
        storedName ? [
            `${KITTY_ART}`,
            `Welcome back, ${storedName}!`,
            `${storedName}@pabasaraOS:~$ Available commands are help, experience, about, clear, education, skills, projects. Type 'help' to get help.`,
        ] : []
    );
    const terminalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (shouldAnimate && isDone) {
            setAskingName(true);
        }
    }, [isDone, shouldAnimate]);

    // Keep the newest output in view while text types out.
    useEffect(() => {
        const el = terminalRef.current;
        if (!el) return;
        const toBottom = () => { el.scrollTop = el.scrollHeight; };
        toBottom();
        const obs = new MutationObserver(toBottom);
        obs.observe(el, { childList: true, subtree: true, characterData: true });
        return () => obs.disconnect();
    }, []);

    const focusInput = () => inputRef.current?.focus({ preventScroll: true });

    const handleCommand = (input: string) => {
        if (FORK_BOMBS.has(input.trim())) {
            const prompt = `${username}@pabasaraOS:~$ ${input}`;
            setHistory((prev) => [...prev, prompt, forkbomb()]);
            return;
        }

        if (isAskingName && !username) {
            const name = input.trim() || "guest";
            localStorage.setItem("username", name);

            setHistory((prev) => [
                ...prev,
                `> ${name}`,
                `${KITTY_ART}`,
                `Welcome, ${name}!`,
                `${name}@pabasaraOS:~$ Available commands are help, experience, about, clear, education, skills, projects. Type 'help' to get started.`,
            ]);

            setUsername(name);
            setAskingName(false);
            return;
        }

        const parts = input.trim().split(" ");
        const cmd = parts[0];
        const args = parts.slice(1);

        let output;
        if (cmd === "cd") {
            output = `cd: this is not a real file system.
Nice try though 😉`;
        }
        else if (commands[cmd]) {
            output = commands[cmd](args, username || "guest");
        }
        else {
            output = `${ERROR_ART}\nCommand not found: ${cmd}`;
        }


        if (output === "__CLEAR__") {
            setHistory([]);
            return;
        }

        if (output === "__LOGOUT__") {
            localStorage.removeItem("username");
            setUsername(null);
            setAskingName(true);
            setHistory([
                "Logging out...",
                "Goodbye!",
                "",
                "Please enter your username to login to the system:",
            ]);
            return;
        }

        const prompt = `${username}@pabasaraOS:~$ ${input}`;
        setHistory((prev) => [...prev, prompt, output]);
    };

    return (
        <div
            className={`term-violet flex flex-col ${embedded ? "h-full text-sm" : "h-screen"} bg-[#12101F] text-[#E9E6FF] font-medium`}
            onClick={focusInput}
            style={{ cursor: 'text' }}
        >

            {/* ===== HEADER / NAVBAR ===== */}
            {!embedded && <div className="relative flex items-center justify-start sm:justify-center px-4 pr-28 sm:pr-4 py-2.5 bg-[#1C1930] border-b border-[#2E2A4F] select-none">
                <div className="absolute left-4 hidden sm:flex gap-2" aria-hidden="true">
                    <span className="w-3 h-3 rounded-full bg-[#A78BFA]" />
                    <span className="w-3 h-3 rounded-full bg-[#C4B5FD]" />
                    <span className="w-3 h-3 rounded-full bg-[#DDD6FE]" />
                </div>
                <div className="text-left sm:text-center leading-tight">
                    <span className="text-[#E9E6FF] text-sm font-bold">Pabasara Kurera</span>
                    <span className="hidden sm:inline text-[#9C97C4] text-sm"> · guest@pabasaraOS: ~</span><br />
                    <span className="text-[#C4B5FD] text-xs">AI Engineer · agentic AI, MCP, RAG</span>
                </div>
            </div>}

            {/* ===== TERMINAL BODY ===== */}
            <div
                ref={terminalRef}
                className="flex-1 min-h-0 p-4 overflow-y-auto"
                onClick={focusInput}
                style={{ cursor: 'text' }}
            >
                {/* Boot sequence */}
                {!storedName && (
                    <>
                        {displayedLines.map((line, idx) => (
                            <AnimatedOutput key={idx} text={line} speed={2} />
                        ))}
                    </>
                )}

                {/* Command history */}
                {history.map((line, idx) => (
                    <AnimatedOutput key={idx} text={line} speed={1} />
                ))}
                {/* Input area */}
                {isAskingName ? (
                    <div className="flex">
                        <span className="text-[#C4B5FD] mr-2">&gt;</span>
                        <TerminalInput
                            onCommand={handleCommand}
                            inputRef={inputRef}
                            history={history}
                            commands={Object.keys(commands)}
                            autoFocus={autoFocus}
                        />
                    </div>
                ) : username ? (
                    <div className="flex" key={username}>
                        <Prompt username={username} />
                        <TerminalInput
                            onCommand={handleCommand}
                            inputRef={inputRef}
                            history={history}
                            commands={Object.keys(commands)}
                            autoFocus={autoFocus}
                        />
                    </div>
                ) : null}
            </div>
            {/* ===== MOBILE COMMAND BAR ===== */}
            {isMobile() && (
                <MobileCommandBar
                    onSelect={(cmd) => handleCommand(cmd)}
                />
            )}

            {/* ===== FOOTER ===== */}
            {!embedded && <div className="h-1 bg-gradient-to-r from-[#6D28D9] via-[#A78BFA] to-[#6D28D9] opacity-60 select-none" />}
        </div>
    );
};

export default Terminal;