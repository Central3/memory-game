import "../styles/cards.css";

function Cards({ pokemonData, handleClick }) {
  return (
    <div className="cards-container">
      {pokemonData.map((item) => {
        const {
          name,
          sprites: { front_default },
        } = item;

        return (
          <div
            key={name}
            onClick={() => handleClick(name)}
            className="card bubblegum-sans-regular"
          >
            <img
              className="poke_img"
              src={front_default}
              alt="pokemon character"
            />
            {name}
          </div>
        );
      })}
    </div>
  );
}

export default Cards;
