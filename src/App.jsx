import Header from "./components/Header";
import Cards from "./components/Cards";
import fetchPokemonData from "./utils/pokemon";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [pokemonData, setPokemonData] = useState([]);

  useEffect(() => {
    fetchPokemonData().then((result) => {
      setPokemonData(result);
    });
  }, []);

  return (
    <div className="main baloo-2">
      <Header />
      <Cards pokemonData={pokemonData} />
    </div>
  );
}

export default App;
