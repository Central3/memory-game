import ScoreBoard from "./ScoreBoard";
import "../styles/header.css";

function Header({ score, bestScore }) {
  return (
    <header>
      <h1 className="game-title bubblegum-sans-regular">Memory Game</h1>
      <ScoreBoard score={score} bestScore={bestScore} />
    </header>
  );
}

export default Header;
