import useMyGames from "../hooks/useMyGames";
import { useNavigate } from "react-router";
import "../css/Stylesheet.css";
import styles from "../css/myGames.module.css";

function MyGames() {
  const navigate = useNavigate();

  const { games, isLoading, error, deleteGame } = useMyGames();



  if (isLoading) {
    return <p className="page-title">Indlæser dine spil...</p>;
  }

  if (error) {
    return <p className="page-title">❌ {error}</p>;
  }

  async function handleDeleteGame(gameId, gameName) {
    const confirmed = window.confirm(
      `Er du sikker på, at du vil slette spillet "${gameName}"?`
    );

    if (!confirmed) return;

    await deleteGame(gameId);
  }


  return (
    <div className="page-container">
      <h1 className="page-title">Mine spil</h1>

      {games.length === 0 ? (
        <div className="box">
        <div className={styles.emptyState}>
          <p>Du har ingen aktive spil endnu.</p>
          <button
            onClick={() => navigate("/ChooseGame")}
            className={styles.openButton}
            style={{ maxWidth: "220px", marginTop: "10px" }}
          >
            Opret dit første spil
          </button>
        </div>
        </div>
      ) : (
        <div className={styles.gamesList}>
          {games.map((game) => {
            const lastFieldIndex = game.totalFields ? game.totalFields - 1 : 20;
            const isFinished =
              game.finished ||
              game.players.some((p) => p.position >= lastFieldIndex);

            // Sorter deltagerne efter længst fremme på banen (og derefter point)
            const sortedPlayers = [...game.players].sort(
              (a, b) => b.position - a.position || b.points - a.points
            );

            return (
              <div
                key={game.id}
                className={`${styles.box} ${isFinished ? styles.finishedGameBox : ""
                  }`}
              >
                <div>
                  {isFinished && (
                    <span className={styles.finishedBadge}>Afsluttet</span>
                  )}

                  <h2>{game.gameName}</h2>
                  <p className={styles.boardInfo}>
                    Plade: {game.boardName} ({game.subject})
                  </p>

                  <h3 >{isFinished ? "Stilling:" : "Deltagere:"}</h3>

                  <div className={styles.playersGrid}>
                    {(isFinished ? sortedPlayers : game.players).map(
                      (player, index) => (
                        <div key={player.id} className={styles.playerCard}>
                          <h4>
                            {isFinished && index === 0 ? "🏆 " : ""}
                            {isFinished ? `${index + 1}. ` : ""}
                            {player.name}
                          </h4>
                          <p>
                            Felt: {player.position} / {lastFieldIndex} • Point:{" "}
                            {player.points}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>
                <div className={styles.buttonContainer}>
                  {!isFinished && (
                    <button
                      onClick={() => navigate(`/game/${game.id}`)}
                      className={styles.openButton}
                    >
                      Åbn spil
                    </button>

                  )}
                  <button
                    onClick={() => handleDeleteGame(game.id, game.gameName)}
                    className={styles.deleteButton}
                  >
                    🗑️ Slet spil
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )
      }
    </div>
  );
}

export default MyGames;