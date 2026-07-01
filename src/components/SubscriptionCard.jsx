import "../styles/cards.css";

const SubscriptionCard = () => {
  return (
    <div className="subscription-card">

      <h2>Current Subscription:</h2>

      <div className="subscription-body">

        <div className="rocket">
            🚀
        </div>

        <div>

          <h3>Seed</h3>

          <span>0</span>

        </div>

      </div>

      <button>Change Plan</button>

    </div>
  );
};

export default SubscriptionCard;