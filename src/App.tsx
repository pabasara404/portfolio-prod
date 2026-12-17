import Desktop from "./os/Desktop.tsx";

// The whole site is the pabasaraOS desktop. The terminal runs inside its own
// window there; /#terminal opens with that window maximised.
function App() {
  return <Desktop />;
}

export default App;
