import React from "react";
import { prettyChoice } from "../utils/rpsLogic";

export default function ResultDisplay({ playerChoice, computerChoice, result }) {
  if (!playerChoice) {
    return <p className="hint">Pick Rock, Paper, or Scissors to start.</p>;
  }

  const message =
    result === "win" ? "You Win ✅" : result === "lose" ? "You Lose ❌" : "Tie 🤝";

  return (
    <div className="result">
      <p><strong>You:</strong> {prettyChoice(playerChoice)}</p>
      <p><strong>Computer:</strong> {prettyChoice(computerChoice)}</p>
      <h2>{message}</h2>
    </div>
  );
}
