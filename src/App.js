import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  const handleUppercase = () => {
    setText(text.toUpperCase());
  };

  const handleLowercase = () => {
    setText(text.toLowerCase());
  };

  const handleReverse = () => {
    setText(text.split("").reverse().join(""));
  };

  const handleClear = () => {
    setText("");
  };

  return (
    <div className="container">
      <h1 className="title">String Utilities App</h1>
      <textarea
        className="text-area"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your text here..."
      ></textarea>
      <div className="btn-group">
        <button onClick={handleUppercase}>Uppercase</button>
        <button onClick={handleLowercase}>Lowercase</button>
        <button onClick={handleReverse}>Reverse</button>
        <button onClick={handleClear}>Clear</button>
      </div>
    </div>
  );
}

export default App;
