import { useEffect, useState } from "react";
import Terminal from "./components/Terminal/Terminal.tsx";
import Desktop from "./os/Desktop.tsx";

// The desktop is the main site. The original full-screen terminal lives at #terminal.
const isTerminal = () => window.location.hash === "#terminal";

function App() {
  const [terminal, setTerminal] = useState(isTerminal);

  useEffect(() => {
    const on = () => setTerminal(isTerminal());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  if (terminal) {
    return (
      <div className="relative">
        <Terminal />
        <button
          onClick={() => { window.location.hash = ""; }}
          className="fixed top-2.5 right-3 z-50 rounded-lg border border-[#2E2A4F] bg-[#12101F] px-3 py-1.5 font-mono text-xs text-[#C4B5FD] hover:bg-[#2E2A4F] hover:text-white"
        >
          ← <span className="hidden sm:inline">back to </span>desktop
        </button>
      </div>
    );
  }
  return <Desktop onFullTerminal={() => { window.location.hash = "terminal"; }} />;
}

export default App;
