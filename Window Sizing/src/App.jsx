import { useEffect, useState } from "react";
import "./app.css";

const App = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    const ResizeWindow = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };
    window.addEventListener("resize", ResizeWindow);
    return () => {
      window.removeEventListener("resize", ResizeWindow);
    };
  }, []);

  return (
    <>
      <div className="App">
        <h1>Tarayıcıyı yeniden boyutlandırarak değerleri görebiliriz. </h1>
        <div className="box">
          <div>
            Width: <span>{width}</span>
          </div>
          <div>
            Height: <span>{height}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
