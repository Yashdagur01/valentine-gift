import React from "react";
import "./Fireflies.css";

export default function Fireflies() {
  const flies = Array.from({ length: 25 });

  return (
    <div className="fireflies">
      {flies.map((_, i) => (
        <span
          key={i}
          className="firefly"
          style={{
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
            animationDelay: Math.random() * 5 + "s",
            animationDuration: 6 + Math.random() * 6 + "s",
          }}
        />
      ))}
    </div>
  );
}
