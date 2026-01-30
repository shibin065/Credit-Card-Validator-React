import React, { useState } from "react";
import validator from "validator";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [message, setMessage] = useState("");
  const [cardType, setCardType] = useState("");
  const [color, setColor] = useState("");

  const detectCardType = (number) => {
    if (/^4/.test(number)) return "Visa";
    if (/^5[1-5]/.test(number)) return "MasterCard";
    if (/^3[47]/.test(number)) return "American Express";
    if (/^6/.test(number)) return "Discover";
    return "Unknown";
  };

  const handleChange = (e) => {
    const value = e.target.value.replace(/\s+/g, "");
    setCardNumber(value);

    if (!value) {
      setMessage("");
      setCardType("");
      return;
    }

    const type = detectCardType(value);
    setCardType(type);

    if (validator.isCreditCard(value)) {
      setMessage("Valid Credit Card");
      setColor("text-success");
    } else {
      setMessage("Invalid Credit Card");
      setColor("text-danger");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow" style={{ maxWidth: "400px" }}>
        <h4 className="mb-3 text-center">Credit Card Validation</h4>

        <input
          type="text"
          className="form-control"
          placeholder="Enter card number"
          value={cardNumber}
          onChange={handleChange}
        />

        {cardType && (
          <p className="mt-2">
            <strong>Card Type:</strong> {cardType}
          </p>
        )}

        <p className={`fw-bold ${color}`}>{message}</p>
      </div>
    </div>
  );
};

export default App;
