import React from "react";
import "./Welcome.css";

export default function Welcome({ next }) {
  return (
    <div className="welcome-container">
      <div className="card">
        <h1>
          Hey Tanushree <span className="heart">❤️</span>
        </h1>

        <div className="hearts">
          💖 💕 💗 💞 💓
        </div>

        <p>I have something very special to ask you...</p>

        <button onClick={next}>Next →</button>
      </div>
    </div>
  );
}
