import "../styles/action.css";

const cards = [
  { image: "/website.png" },
  { image: "/funnel.png" },
  { image: "/product.png" },
  { image: "/checkout.png" },
];

const ActionCards = () => {
  return (
    <div className="actionCards">
      {cards.map((card, index) => (
        <div className="actionCard" key={index}>
          <img src={card.image} alt="" />
        </div>
      ))}
    </div>
  );
};

export default ActionCards;