import "../css/Stylesheet.css";
import { Link } from "react-router";
import styles from "../css/home.module.css";
import takeAChanceImage from "../assets/gameboards/take-a-chance-plade-test.png";

export default function Home() {
  const games = [
    {
      id: 1,
      name: "Take a chance",
      description:
        "Føler du dig heldig? Så besøg den mystiske sandsynlighedsø. Hvor held er din bedste ven, når det kommer til øens mange udfordringer.",
      image: takeAChanceImage,
      link: "/gameDescriptions/takeAChance",
    },
    {
      id: 2,
      name: "Back in time",
      description: "(Kommer snart Spil er under udvikling)",
      image: null,
    },


  ];

  return (
    <div className={styles.navbar}>
        <div className={styles.textColor}>
          <h1>Velkommen</h1>
          <p>Fønix Design er midlertidigt i brug som et portefolio/skoleprojekt.</p>
          <p>Her kan du læse om de spil der fremgår på siden. Det kræver login for at spille</p>
        </div>
      
      <div className={styles.gamesContainer}>
        {games.map((game) => {
          const gameContent = (
            <>
              {game.image ? (
                <img
                  src={game.image}
                  alt={game.name}
                  className="game-display-image"
                />
              ) : (
                <div className="game-display-image" />
              )}

              <div className="game-display-content">
                <h2>{game.name}</h2>
                <p>{game.description}</p>
              </div>
            </>
          );

          return (
            <div className={styles.gameDisplay} key={game.id}>
              {game.link ? (
                <Link
                  to={game.link}
                  className={styles["descripstion-link"]}
                >
                  {gameContent}
                </Link>
              ) : (
                gameContent
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}