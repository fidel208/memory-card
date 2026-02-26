import Card from "./card";

export default function CardGrid({ cards, onCardClick }) {
  return (
    <div className="card-grid">
      {cards.map((card) => (
        <Card
          key={card.id}
          id={card.id}
          image={card.image}
          title={card.title}
          onClick={onCardClick}
        />
      ))}
    </div>
  );
}
