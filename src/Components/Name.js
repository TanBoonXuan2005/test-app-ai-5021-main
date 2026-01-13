import { useState } from "react";
import "../css/styles-name.css";

function Name() {
  const [inputValue, setInputValue] = useState("");
  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100">
      <h1>Welcome, {inputValue || "Guest"}!</h1>
      <label htmlFor="nameInput" className="form-label">Enter Your Name</label>
      <input
        type="text"
        id="nameInput"
        className="form-control w-50"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Type your name here"
      />
    </div>
  );
}

export default Name;
