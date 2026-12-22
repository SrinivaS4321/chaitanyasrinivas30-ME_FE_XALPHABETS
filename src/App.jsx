
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [output, setOutput] = useState("");

  const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const handleLetterClick = (letter) => {
    setOutput((prev) => prev + letter);
  };

  const handleBackspace = () => {
    setOutput((prev) => prev.slice(0, -1));
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (/^[a-zA-Z]$/.test(event.key)) {
        setOutput((prev) => prev + event.key.toUpperCase());
      } else if (event.key === "Backspace") {
        setOutput((prev) => prev.slice(0, -1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="app-container">
      <div className="alphabet-card">

        <h1>Alphabet Buttons</h1>

        <p className="subtitle">
          Click letters (or use your keyboard) to build text.
        </p>

        <div className="output">
          {output || (
            <span className="placeholder">
              Your text will appear here...
            </span>
          )}
        </div>

        <div className="backspace-container">
          <button
            className="backspace"
            onClick={handleBackspace}
          >
            Backspace
          </button>
        </div>

        <div className="alphabet-grid">
          {alphabets.map((letter) => (
            <button
              key={letter}
              className="key"
              onClick={() => handleLetterClick(letter)}
            >
              {letter}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
