import React, { useState } from "react";
import Welcome from "./components/Welcome";
import Proposal from "./components/Proposal";
import YesPage from "./components/YesPage";
import GiftPage from "./components/GiftPage";
import HeartsBackground from "./components/HeartsBackground"; 
import Fireflies from "./components/Fireflies";

function App() {
  const [step, setStep] = useState(1);

  return (
    <div>
      <HeartsBackground />  
      <Fireflies />
      {step === 1 && <Welcome next={() => setStep(2)} />}
      {step === 2 && <Proposal yes={() => setStep(3)} />}
      {step === 3 && <YesPage next={() => setStep(4)} />}
      {step === 4 && <GiftPage />}
    </div>
  );
}

export default App;
