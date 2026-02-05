import React, { useState } from "react";
import "./Proposal.css";

export default function Proposal({ yes }) {
  const requests = [
    "Will you be my Valentine? ❤️",
    "Ek baar soch lo na 🥺",
    "Itna bhi bura nahi hoon 😭",
    "Dil se pooch raha hoon 💖",
    "Man jao pleaseeee 🥹",
    "Tannuu man jao pleaseeee 🥹",
    "Soch lo 😭",
    "Man jao pleaseeee 🥹",
    "Last time pooch raha hoon 😢",
  ];

  const [headingText, setHeadingText] = useState(requests[0]);
  const [reqIndex, setReqIndex] = useState(0);

  const [noStyle, setNoStyle] = useState({});
  const [yesSize, setYesSize] = useState(1);

  const moveNo = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    setNoStyle({
      transform: `translate(${x}px, ${y}px)`,
    });

    setYesSize((prev) => prev + 0.15);
  };

  const changeHeading = () => {
    const next = (reqIndex + 1) % requests.length;
    setReqIndex(next);
    setHeadingText(requests[next]);
  };

  return (
    <div className="proposal-container">
      <div className="card">
        <h1>Tanushree 💖</h1>
        <h2>{headingText}</h2>

        <div className="buttons">
          <button
            className="yes-btn"
            style={{ transform: `scale(${yesSize})` }}
            onClick={yes}
          >
            YES 💕
          </button>

<button
  className="no-btn"
  style={noStyle}
  onMouseEnter={() => {
    changeHeading();
    moveNo();
  }}
  onClick={() => {
    changeHeading();
    moveNo();
  }}
>
  No 😒
</button>

        </div>
      </div>
    </div>
  );
}
