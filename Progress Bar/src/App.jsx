import { useState } from "react";
import "./styles.css";
import { ProgressBar } from "./ProgressBar";

function App() {
  const [val, setVal] = useState(0);

  return (
    <>
      <div className="App">
        <h1>Progress bar</h1>
        <ProgressBar width = {val} />
        <form>
          <label htmlFor="percent">Input Percentage:</label>
          <input
            id="percent"
            type="number"
            min="0"
            max="100"
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
          />
        </form>
      </div>
    </>
  );
}

export default App;
