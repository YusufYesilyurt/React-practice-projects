import { useState } from "react";
import "./app.css";

function App() {
  const [active, isActive] = useState(false);
  console.log(active);
  return (
    <>
      <div className="container">
        <h1>Welcome to React Challenges</h1>
        {active && <h2>Suprise!</h2>}
        <div>You can show/hide it by clicking the button</div>
        <button onClick={() => isActive((active) => !active)}>Show/Hide</button>
      </div>
    </>
  );
}

export default App;
