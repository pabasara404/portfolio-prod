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
          className="fixed top-3 right-3 z-50 rounded-md border border-green-700 bg-black/80 px-3 py-1 text-xs text-green-400 hover:bg-green-900/40"
        >
          ← back to desktop
        </button>
      </div>
    );
  }
  return <Desktop onFullTerminal={() => { window.location.hash = "terminal"; }} />;
}

export default App;
