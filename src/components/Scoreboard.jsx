import React from "react";

export default function Scoreboard({ score, rounds }) {
  return (
    <div className="scoreboard">
      <div><strong>Rounds:</strong> {rounds}</div>
      <div><strong>You:</strong> {score.player}</div>
      <div><strong>Computer:</strong> {score.computer}</div>
      <div><strong>Ties:</strong> {score.ties}</div>
    </div>
  );
}
