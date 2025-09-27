import { useState } from "react";
import "./app.css";

function App() {
  const [city, setCity] = useState("");
  const [cities, setCities] = useState([]);

  const addCities = () => {
    if (city.trim() === "") return;
    setCities([...cities, city]);
    setCity("");
  };
  const deleteCities = (index) => {
    setCities(cities.filter((_, i) => i !== index));
  };

  return (
    <>
      <div className="content">
        <div className="box">
          <h1>City Todo App</h1>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city"
          />
          <button className="addButton" onClick={addCities}>
            Add
          </button>
          <ul>
            {cities &&
              cities.map((e, i) => (
                <li key={i}>
                  {e} <button onClick={() => deleteCities(i)}> Delete </button>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
