import { useEffect, useState } from "react";
import "./app.css";
function App() {
  const [clickCount, setClickCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [isTimerRunning, setIsTimeRunning] = useState(true);
  const handleClick = () => {
    if (isTimerRunning) {
      setClickCount((prev) => prev + 1);
    }
  };
  useEffect(() => {
    if (timeLeft == 0) {
      setIsTimeRunning(false);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  return (
    <div className="App">
      <h1>Zaman bitene kadar tıklayabildiğin kadar tıkla.</h1>
      <div className="countBox">
        <h2>{clickCount}</h2>
        <p>Kalan süre:{timeLeft} saniye</p>
        {isTimerRunning && <button onClick={handleClick}>+</button>}
      </div>
    </div>
  );
}

export default App;
