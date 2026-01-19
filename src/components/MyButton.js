import { useState } from "react";

export default function MyButton({ children }) {
  const [hover, setHover] = useState(false);

  const buttonStyle = {
    backgroundColor: hover ? "#5e005b" : "#7A0077",
    color: "white",
    borderRadius: "5px",
    padding: "10px 20px",
    border: "none",
    cursor: "pointer",
  };

  return (
    <button
      style={buttonStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {children}
    </button>
  );
}
