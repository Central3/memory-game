import "../styles/cards.css";

export default function Cards() {
  return (
    <div className="cards-container">
      {Array.from({ length: 12 }).map((item, index) => {
        return (
          <div key={index} className="card">
            Card {index + 1}
          </div>
        );
      })}
    </div>
  );
}
