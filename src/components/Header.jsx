import ScoreBoard from "./ScoreBoard";
import "../styles/header.css";

export default function Header() {
  return (
    <header>
      <h1 className="game-title bubblegum-sans-regular">Memory Game</h1>
      <ScoreBoard />
    </header>
  );
}
