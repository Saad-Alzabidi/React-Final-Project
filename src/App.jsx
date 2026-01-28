import "./App.css";
import { useState } from "react";
import ChoiceButtons from "./components/ChoiceButtons";
import ResultDisplay from "./components/ResultDisplay";
import Scoreboard from "./components/Scoreboard";
import History from "./components/History";
import { getComputerChoice, getResult } from "./utils/rpsLogic";

export default function App() {
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [rounds, setRounds] = useState(0);
  const [score, setScore] = useState({ player: 0, computer: 0, ties: 0 });
  const [history, setHistory] = useState([]);

  function handlePick(choice) {
    const comp = getComputerChoice();
    const r = getResult(choice, comp);

    setPlayerChoice(choice);
    setComputerChoice(comp);
    setResult(r);

    setRounds((prev) => prev + 1);

    setScore((prev) => {
      if (r === "win") return { ...prev, player: prev.player + 1 };
      if (r === "lose") return { ...prev, computer: prev.computer + 1 };
      return { ...prev, ties: prev.ties + 1 };
    });

    setHistory((prev) => [
      ...prev,
      { round: rounds + 1, player: choice, computer: comp, result: r },
    ]);
  }

  function handleReset() {
    setPlayerChoice("");
    setComputerChoice("");
    setResult("");
    setRounds(0);
    setScore({ player: 0, computer: 0, ties: 0 });
    setHistory([]);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Rock Paper Scissors</h1>
        <p>First to whatever score you want — just play!</p>
      </header>

      <Scoreboard score={score} rounds={rounds} />

      <ChoiceButtons onPick={handlePick} disabled={false} />

      <ResultDisplay
        playerChoice={playerChoice}
        computerChoice={computerChoice}
        result={result}
      />

      <div className="controls">
        <button className="reset" onClick={handleReset}>
          Reset Game
        </button>
      </div>

      <History history={history} />
    </div>
  );
}
