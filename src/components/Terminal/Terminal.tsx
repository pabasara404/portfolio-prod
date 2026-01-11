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

const Terminal = () => {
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
    const { displayedLines, isDone, currentLineIndex } = useTypeAnimation(
        shouldAnimate ? bootLines : [],
        400,
        2
    );

    const [history, setHistory] = useState<string[]>(
        storedName ? [
            `${KITTY_ART}`,
            `Welcome back, ${storedName}!`,
            `${storedName}@portfolio:~$ Available commands are help, experience, about, clear, education, skills, projects. Type 'help' to get help.`,
        ] : []
    );
    const terminalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (shouldAnimate && isDone) {
            setAskingName(true);
        }
    }, [isDone, shouldAnimate]);

    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [displayedLines, history, isDone]);

    const handleCommand = (input: string) => {
        if (FORK_BOMBS.has(input.trim())) {
            const prompt = `${username}@portfolio:~$ ${input}`;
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
                `${name}@portfolio:~$ Available commands are help, experience, about, clear, education, skills, projects. Type 'help' to get started.`,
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

        const prompt = `${username}@portfolio:~$ ${input}`;
        setHistory((prev) => [...prev, prompt, output]);
    };

    return (
        <div
            className="flex flex-col h-screen bg-black text-green-400 font-mono"
            onClick={() => inputRef.current?.focus()}
            style={{ cursor: 'text' }}
        >

            {/* ===== HEADER / NAVBAR ===== */}
            <div className="text-center py-1 border-b border-green-600 select-none">
                <span className="text-green-500 text-lg font-bold">Pabasara Kurera</span><br />
                <span className="text-green-400 text-sm opacity-70">Full Stack Engineer (AI / Backend Focus)</span>
            </div>

            {/* ===== TERMINAL BODY ===== */}
            <div
                ref={terminalRef}
                className="flex-1 p-4 overflow-y-auto"
                onClick={() => inputRef.current?.focus()}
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
                        <span className="text-green-500 mr-2">&gt;</span>
                        <TerminalInput
                            onCommand={handleCommand}
                            inputRef={inputRef}
                            history={history}
                            commands={Object.keys(commands)}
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
            <div className="text-center py-1 border-t border-green-600 select-none">
            </div>
        </div>
    );
};

export default Terminal;