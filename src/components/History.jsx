import React from "react";
import { prettyChoice } from "../utils/rpsLogic";

export default function History({ history }) {
  if (history.length === 0) return null;

  return (
    <div className="history">
      <h3>History</h3>
      <ul>
        {history.slice().reverse().map((h, i) => (
          <li key={i}>
            Round {h.round}: You {prettyChoice(h.player)} vs Computer {prettyChoice(h.computer)} → <strong>{h.result}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
