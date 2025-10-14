import Header from "./components/Header";
import Cards from "./components/Cards";
import fetchPokemonData from "./utils/pokemon";
import shuffle from "./utils/shuffle";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const [selected, setSelected] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    fetchPokemonData().then((result) => {
      setPokemonData(result);
    });
  }, []);

  function handleCardClick(name) {
    if (selected.includes(name)) {
      if (score > bestScore) setBestScore(score);
      setSelected([]);
      setScore(0);
    } else {
      setSelected([...selected, name]);
      setScore(score + 1);
    }
    setPokemonData(shuffle(pokemonData));
  }

  return (
    <div className="main baloo-2">
      <Header score={score} bestScore={bestScore} />
      <Cards pokemonData={pokemonData} handleClick={handleCardClick} />
    </div>
  );
}

export default App;
