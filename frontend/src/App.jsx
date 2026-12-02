import { useState } from "react";
import "./App.css";

function App() {
  const [number1, setNumber1] = useState("");
  const [number2, setNumber2] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000";

  // Function to call FastAPI
  const addNumbers = async () => {
    setError("");

    if (number1 === "" || number2 === "") {
      setError("Please enter both numbers.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          number1: Number(number1),
          number2: Number(number2),
        }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      setResult(data.result);
    } catch (error) {
      setError("Unable to connect to the backend.");
    }
  };

  return (
    <div className="calculator">
      <h1>Simple Calculator</h1>
      <p className="subtitle">Add two numbers</p>

      <label htmlFor="number1">Enter first number</label>
      <input
        id="number1"
        type="number"
        value={number1}
        onChange={(e) => setNumber1(e.target.value)}
        placeholder="Enter first number"
      />

      <label htmlFor="number2">Enter second number</label>
      <input
        id="number2"
        type="number"
        value={number2}
        onChange={(e) => setNumber2(e.target.value)}
        placeholder="Enter second number"
      />

      <button onClick={addNumbers}>Add Numbers</button>

      {error && <p className="error">{error}</p>}

      <div className="result">
        <p>Result</p>
        <h2>{result !== null ? result : "--"}</h2>
      </div>
    </div>
  );
}

export default App;