import styles from "../../css/game.module.css";

import kevin from "../../assets/pieces/kevin.png";
import lemuren from "../../assets/pieces/lemuren.png";
import lennart from "../../assets/pieces/lennart.png";
import odder from "../../assets/pieces/odder.png";

const PIECES = {
  kevin,
  lemuren,
  lennart,
  odder,
};


export default function PlayersGrid({
  players,
  currentPlayerIndex,
  lastFieldIndex,
}) {
 


  return (
    <div className={styles.playersColumn}>
      <h2 className={styles.textColorToBg}>Status</h2>

      <div className={styles.playersGrid}>
        {(players || []).map((player, index) => {
          console.log("SPILLERDATA:", JSON.stringify(player, null, 2));
          const isAtGoal = player.position >= lastFieldIndex;
          const isActive = index === currentPlayerIndex;

          const pieceImage = PIECES[player.pieceId];

          return (
            <div
              key={player.id}
              className={`${styles.playerCard} ${isAtGoal
                ? styles.winnerCard
                : isActive
                  ? styles.activePlayer
                  : ""
                }`}
            >
              <div className={styles.playerIndicators}>
                {player.shieldOfDestiny && (
                  <span title="Skæbneskjold">
                    🛡️
                  </span>
                )}

                {isActive && (
                  <span
                    className={styles.activeIndicator}
                    title="yourTurn"
                  />
                )}
              </div>
              {/* SPILLERENS FIGUR */}
              <div className={styles.statusPiece}>
                {pieceImage ? (
                  <img
                    src={pieceImage}
                    alt={`${player.name}s spillebrik`}
                  />
                ) : (
                  <div className={styles.statusInitial}>
                    {player.name?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              <h3>
                {isAtGoal ? "🏆 " : ""}
                {player.name}
              </h3>

             
              <p>
                <strong>Position:</strong> {player.position} / {lastFieldIndex}
              </p>

              <p>
                <strong>Point:</strong> {player.points}
              </p>



              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(
                        0,
                        (player.position / lastFieldIndex) * 100
                      )
                    )}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}