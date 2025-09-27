import { useState } from "react";
import "./app.css";

function App() {
  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [age, setAge] = useState();
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && fullname && age) {
      setSubmittedData({
        username: username.toUpperCase(),
        fullname: fullname.toUpperCase(),
        age,
      });
    }
  };

  return (
    <>
      <div className="App">
        <div className="form">
          <form onSubmit={handleSubmit}>
            <label>Username:</label>
            <input
              type="text"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <label>Fullname:</label>
            <input
              type="text"
              name="fullname"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
            />

            <label>Age:</label>
            <input
              type="number"
              name="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />

            <button type="submit">Submit</button>
          </form>
        </div>
        <div className="list">
          {submittedData && (
            <div>
              <h3>Request result</h3>
              <ul>
                <li>{submittedData.username}</li>
                <li>{submittedData.fullname}</li>
                <li>{submittedData.age}</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
