import React from "react";
import "./YesPage.css";

export default function YesPage({ next }) {
  return (
    <div className="yes-container">
      <div className="yes-card">
        <h1>Yayyy!!! 💖🥰</h1>

        <div className="hearts">💗 💕 💞 💓 💖</div>

        <p>
          Tanushree ❤️ <br />
          You just made me the happiest person in the world. <br />
          I promise to make you smile every single day 😊
        </p>

        <h2>Happy Valentine’s Day 🌹</h2>

        <button className="gift-btn" onClick={next}>
          Open Your Gift 🎁
        </button>
      </div>
    </div>
  );
}

