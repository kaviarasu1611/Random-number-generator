import { useState } from "react";
import "./RandomNumber.css";

function RandomNumber() {
  const [number, setNumber] = useState(null);

  const generateNumber = () => {
    const random = Math.floor(Math.random() * 500) + 1;
    setNumber(random);
  };

  return (
    <div className="container">
      <h1>Random Number Generator</h1>

      {number === null ? (
        <p className="message">No number generated yet</p>
      ) : (
        <h2 className="number">{number}</h2>
      )}

      <button onClick={generateNumber}>
        Generate Random Number
      </button>
    </div>
  );
}

export default RandomNumber;