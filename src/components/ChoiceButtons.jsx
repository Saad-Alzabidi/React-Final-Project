import React from "react";

export default function ChoiceButtons({ onPick, disabled }) {
  return (
    <div className="choices">
      <button disabled={disabled} onClick={() => onPick("rock")}>Rock</button>
      <button disabled={disabled} onClick={() => onPick("paper")}>Paper</button>
      <button disabled={disabled} onClick={() => onPick("scissors")}>Scissors</button>
    </div>
  );
}
