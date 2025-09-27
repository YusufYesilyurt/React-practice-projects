import { useEffect } from "react";
import { useState } from "react";
import "./app.css";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const startTimer = () => {
    setIsRunning(true);
  };
  const stopTimer = () => {
    setIsRunning(false);
  };
  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <>
      <div className="content">
        <h1>Stopwatch/Timer</h1>
        <div>
          <span> {Math.floor(seconds / 60)} mins </span>
          <span> {seconds % 60} secs</span>
        </div>
        <div>
          <button className="start" onClick={startTimer}>
            Start
          </button>
          <button className="stop" onClick={stopTimer}>
            Stop
          </button>
          <button className="reset" onClick={resetTimer}>
            Reset
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
