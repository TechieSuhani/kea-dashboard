import "../styles/cards.css";
import hero from "../assets/hero.png";

const WelcomeCard = () => {
  return (
    <div className="welcome-card">

      <div className="welcome-left">

        <h1>Hello Suhani !</h1>

        <p>
          Happy Wednesday, get a quick snapshot
          <br />
          of everything at the tip of
          <br />
          your fingers.
        </p>

      </div>

      <div className="welcome-right">
        <img src={hero} alt="hero" />
      </div>

    </div>
  );
};

export default WelcomeCard;