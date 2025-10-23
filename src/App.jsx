import Header from "./components/Header";
import Cards from "./components/Cards";
import fetchPokemonData from "./utils/pokemon";
import RestartScreen from "./components/RestartScreen";
import shuffle from "./utils/shuffle";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const [selected, setSelected] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameState, setGameState] = useState("start");

  useEffect(() => {
    fetchPokemonData().then((result) => {
      setPokemonData(result);
    });
  }, []);

  function handleRestartClick() {
    setGameState("start");
    setScore(0);
  }

  function handleCardClick(name) {
    if (selected.includes(name)) {
      if (score > bestScore) setBestScore(score);
      setSelected([]);
      setGameState("over");
    } else {
      if (score === pokemonData.length - 1) {
        setBestScore(0);
        setGameState("won");
      }
      setSelected([...selected, name]);
      setScore(score + 1);
      setPokemonData(shuffle(pokemonData));
    }
  }

  return (
    <div className="main baloo-2">
      <Header score={score} bestScore={bestScore} />
      {gameState === "start" ? (
        <Cards pokemonData={pokemonData} handleClick={handleCardClick} />
      ) : (
        <RestartScreen
          gameState={gameState}
          handleRestartClick={handleRestartClick}
        />
      )}
    </div>
  );
}

export default App;
