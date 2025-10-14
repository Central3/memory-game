function ScoreBoard({ score, bestScore }) {
  return (
    <div className="score-section">
      <p>Score: {score}</p>
      <p>Best Score: {bestScore}</p>
    </div>
  );
}

export default ScoreBoard;
