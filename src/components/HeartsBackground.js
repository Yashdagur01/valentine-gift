import React from "react";
import "./HeartsBackground.css";

export default function HeartsBackground() {
  const hearts = Array.from({ length: 30 });

  return (
    <div className="hearts-bg">
      {hearts.map((_, i) => (
        <span
          key={i}
          className="bg-heart"
          style={{
            left: Math.random() * 100 + "%",
            animationDuration: 5 + Math.random() * 5 + "s",
            fontSize: 16 + Math.random() * 20 + "px",
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
