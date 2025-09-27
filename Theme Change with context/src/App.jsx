import { createContext, useContext, useState } from "react";
import "./App.css";

const themeContext = createContext();

function Comp1() {
  const { theme } = useContext(themeContext);
  return <h1>Mevcut tema: {theme}</h1>;
}
function Comp2() {
  const { setTheme } = useContext(themeContext);
  return (
    <div>
      <button onClick={() => setTheme("light")}>Light</button>
      <button onClick={() => setTheme("dark")}>Dark</button>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <>
      <themeContext.Provider value={{ theme, setTheme }}>
        <div className={`App ${theme}`}>
          <div className="box">
            <Comp1></Comp1>
            <Comp2></Comp2>
          </div>
        </div>
      </themeContext.Provider>
    </>
  );
}

export default App;
