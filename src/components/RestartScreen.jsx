import "../styles/restartScreen.css";

function RestartScreen({ handleRestartClick, gameState }) {
  return (
    <div className="restart-card">
      <h2>Game Over</h2>
      <p>{gameState === "over" ? "You lost" : "You Won"}</p>
      <button className="restart-btn" onClick={handleRestartClick}>
        Restart
      </button>
    </div>
  );
}

export default RestartScreen;
