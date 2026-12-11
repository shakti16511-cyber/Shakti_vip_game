
import React, { useState } from "react";

const CHICKEN_LEVELS = [
  2, 2.5, 3, 4, 5, 6, 8,
  10, 12, 15, 18, 20, 25, 30
];

export default function ChickenGame({
  coins,
  setCoins,
  bet: initialBet = 50
}) {
  const [bet, setBet] = useState(initialBet);
  const [step, setStep] = useState(0);
  const [active, setActive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("ready");
  const [message, setMessage] = useState("START YOUR JOURNEY");
  const [history, setHistory] = useState([]);
  const [chickenJump, setChickenJump] = useState(false);

  const multiplier = step > 0
    ? CHICKEN_LEVELS[step - 1]
    : 0;

  const payout = Math.floor(bet * multiplier);

  const startGame = () => {
    const amount = Number(bet);

    if (!Number.isInteger(amount) || amount < 10 || amount > 5000) {
      setMessage("BET 10 - 5000 COINS");
      return;
    }

    if (amount > coins) {
      setMessage("NOT ENOUGH COINS!");
      return;
    }

    setCoins(prev => prev - amount);
    setStep(0);
    setActive(true);
    setBusy(false);
    setStatus("playing");
    setMessage("CHICKEN IS READY!");
  };

  const moveForward = () => {
    if (!active || busy || step >= CHICKEN_LEVELS.length) return;

    setBusy(true);
    setChickenJump(true);

    setTimeout(() => {
      const failed = Math.random() < 0.35;

      if (failed) {
        setActive(false);
        setStatus("lost");
        setMessage("OH NO! CHICKEN GOT CAUGHT!");

        setHistory(prev => [
          {
            result: "LOST",
            amount: bet,
            time: new Date().toLocaleTimeString()
          },
          ...prev
        ]);

        setBusy(false);
        setChickenJump(false);
        return;
      }

      const nextStep = step + 1;
      setStep(nextStep);

      if (nextStep === CHICKEN_LEVELS.length) {
        const winAmount = Math.floor(
          bet * CHICKEN_LEVELS[nextStep - 1]
        );

        setCoins(prev => prev + winAmount);
        setActive(false);
        setStatus("won");
        setMessage("30X JACKPOT! YOU WON!");

        setHistory(prev => [
          {
            result: "WON",
            amount: winAmount,
            time: new Date().toLocaleTimeString()
          },
          ...prev
        ]);
      } else {
        setMessage("SAFE! KEEP GOING!");
      }

      setBusy(false);
      setChickenJump(false);
    }, 650);
  };

  const cashOut = () => {
    if (!active || step === 0 || busy) return;

    const winAmount = Math.floor(bet * multiplier);

    setCoins(prev => prev + winAmount);
    setActive(false);
    setStatus("won");
    setMessage(`YOU WON ${winAmount} COINS!`);

    setHistory(prev => [
      {
        result: "WON",
        amount: winAmount,
        time: new Date().toLocaleTimeString()
      },
      ...prev
    ]);
  };

  const resetGame = () => {
    setStep(0);
    setActive(false);
    setBusy(false);
    setStatus("ready");
    setMessage("START YOUR JOURNEY");
  };

  return (
    <div className="chicken-pro">

      <div className="chicken-header">
        <div>
          <span className="chicken-tag">PREMIUM ARCADE</span>
          <h1>🐔 CHICKEN ROAD</h1>
          <p>Cross the road. Multiply your rewards.</p>
        </div>

        <div className="chicken-wallet">
          <small>YOUR BALANCE</small>
          <strong>🪙 {coins}</strong>
        </div>
      </div>

      <div className="chicken-multiplier">
        <small>CURRENT MULTIPLIER</small>
        <strong>{multiplier || "1.00"}X</strong>
        <span>Potential Win: 🪙 {payout}</span>
      </div>

      <div className="chicken-road">
        <div className="road-start">START</div>

        <div className="road-lanes">
          {CHICKEN_LEVELS.map((value, index) => {
            const crossed = index < step;
            const current = index === step && active;

            return (
              <div
                className={`road-lane ${
                  crossed ? "lane-safe" : ""
                } ${current ? "lane-current" : ""}`}
                key={index}
              >
                <span className="lane-number">
                  {index + 1}
                </span>

                <span className="lane-car">
                  {crossed ? "✅" : "🚗"}
                </span>

                <strong>{value}X</strong>

                {current && (
                  <span className="lane-chicken">
                    🐔
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="road-finish">🏆 FINISH</div>
      </div>

      <div className={`chicken-message ${status}`}>
        {message}
      </div>

      <div className="chicken-controls">

        <label>YOUR BET</label>

        <div className="chicken-bet-row">
          <button
            onClick={() => setBet(Math.max(10, Number(bet) - 10))}
            disabled={active}
          >−</button>

          <input
            type="number"
            min="10"
            max="5000"
            value={bet}
            disabled={active}
            onChange={e => setBet(e.target.value)}
          />

          <button
            onClick={() => setBet(Math.min(5000, Number(bet) + 10))}
            disabled={active}
          >+</button>
        </div>

        <div className="chicken-chips">
          {[50, 100, 250, 500, 1000].map(value => (
            <button
              key={value}
              disabled={active}
              onClick={() => setBet(value)}
            >
              {value}
            </button>
          ))}
        </div>

        {!active ? (
          <button
            className="chicken-start"
            onClick={startGame}
            disabled={busy}
          >
            🐔 START GAME
          </button>
        ) : (
          <>
            <button
              className="chicken-go"
              onClick={moveForward}
              disabled={busy}
            >
              {busy ? "🐔 MOVING..." : "⬆ AAGE BADHO"}
            </button>

            <button
              className="chicken-cashout"
              onClick={cashOut}
              disabled={busy || step === 0}
            >
              💰 CASH OUT — {payout} COINS
            </button>
          </>
        )}

        {!active && status !== "ready" && (
          <button className="chicken-reset" onClick={resetGame}>
            🔄 NEW ROUND
          </button>
        )}
      </div>

      <div className="chicken-history">
        <h3>RECENT RESULTS</h3>

        {history.slice(0, 5).map((item, index) => (
          <div className="chicken-history-item" key={index}>
            <span>{item.time}</span>
            <strong className={item.result === "WON" ? "won" : "lost"}>
              {item.result} · {item.amount} COINS
            </strong>
          </div>
        ))}

        {history.length === 0 && (
          <p>No rounds played yet.</p>
        )}
      </div>

    </div>
  );
}