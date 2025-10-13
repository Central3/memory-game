async function fetchPokemonData() {
  const apiUrl = "https://pokeapi.co/api/v2/pokemon?limit=12";

  try {
    const pokemonListResponse = await fetch(apiUrl);
    const pokemonListData = await pokemonListResponse.json();
    const pokemonDetails = await Promise.all(
      pokemonListData.results.map(async (result) => {
        const detailResponse = await fetch(result.url);
        return detailResponse.json();
      })
    );
    return pokemonDetails;
  } catch (error) {
    alert(error);
  }
}

export default fetchPokemonData;
