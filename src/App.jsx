import React, { useState, useEffect } from "react";
import "./app.css";

export default function App() {
  const colors = ["red", "green", "violet"];

  const [selected, setSelected] = useState(null);
  const [randomColor, setRandomColor] = useState(null);
  const [timer, setTimer] = useState(3);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);

  // Scoreboard
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);

  // Last 5 bets history
  const [history, setHistory] = useState([]);

  // Timer Logic
  useEffect(() => {
    let interval;
    if (running && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (running && timer === 0) {
      finishRound();
    }
    return () => clearInterval(interval);
  }, [running, timer]);

  const startRound = () => {
    if (!selected) {
      alert("Please select a color before starting!");
      return;
    }
    setResult(null);
    setRandomColor(null);
    setTimer(3);
    setRunning(true);
  };

  const finishRound = () => {
    const generated = colors[Math.floor(Math.random() * colors.length)];
    setRandomColor(generated);
    setRunning(false);

    const isWin = selected === generated;
    const outcome = isWin ? "WIN" : "LOSS";

    if (isWin) setWins((w) => w + 1);
    else setLosses((l) => l + 1);

    setResult(outcome);

    // Add to last 5 bets
    setHistory((prev) => {
      const entry = {
        user: selected,
        system: generated,
        outcome: outcome,
      };
      const updated = [entry, ...prev];
      return updated.slice(0, 5);
    });
  };

  return (
    <div className="container">
      <h1>Color Prediction Game</h1>

      {/* Color Select Buttons */}
      <div className="screen">
        {colors.map((c) => (
          <button
            key={c}
            className={`color-btn ${c} ${selected === c ? "active" : ""}`}
            disabled={running}
            onClick={() => setSelected(c)}
          >
            {c.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Timer */}
      <h2>Timer: {timer}</h2>

      {!running && (
        <button className="start-btn" onClick={startRound}>
          Start
        </button>
      )}

      {/* Round Result */}
      {result && (
        <div className="scoreboard">
          <p>
            <strong>System Picked:</strong> {randomColor.toUpperCase()}
          </p>
          <p>
            <strong>You Picked:</strong> {selected.toUpperCase()}
          </p>
          <h2>{result === "WIN" ? "🎉 You WIN!" : "❌ You LOST!"}</h2>
        </div>
      )}

      {/* Scoreboard */}
      <div className="scoreboard" style={{ marginTop: "25px" }}>
        <h3>Scoreboard</h3>
        <p>
          Wins: <strong style={{ color: "#0aff61" }}>{wins}</strong>
        </p>
        <p>
          Losses: <strong style={{ color: "#ff3b3b" }}>{losses}</strong>
        </p>
      </div>

      {/* Last 5 Bets */}
      <div className="scoreboard" style={{ marginTop: "25px" }}>
        <h3>Last 5 Bets</h3>

        {history.length === 0 && <p>No bets placed yet...</p>}

        {history.map((item, index) => (
          <p key={index}>
            <strong>{item.user.toUpperCase()}</strong> →{" "}
            {item.system.toUpperCase()} ({item.outcome})
          </p>
        ))}
      </div>
    </div>
  );
}
