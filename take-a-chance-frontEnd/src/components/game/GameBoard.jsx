
import styles from "../../css/gameBoard.module.css";
import BOARD_CONFIG from "../../data/BoardConfig";

import kevin from "../../assets/pieces/kevin.png";
import lemuren from "../../assets/pieces/lemuren.png";
import lennart from "../../assets/pieces/lennart.png";
import odder from "../../assets/pieces/odder.png";

// Figurer til Take a Chance
const TAKE_A_CHANCE_PIECES = {
  kevin,
  lemuren,
  lennart,
  odder,
};

export default function GameBoard({
  gameBoardId,
  fields,
  players,
  currentPlayerId,
}) {

  const board = BOARD_CONFIG[gameBoardId];

  if (!board) {
    return <p>Der findes ikke et billede til denne spilleplade.</p>;
  }

  return (
    <div
      className={styles.board}
      style={{
        "--board-ratio": `${board.width} / ${board.height}`,
        backgroundImage: `url(${board.image})`,
      }}
    >
      {(fields || []).map((field) => (
        <div
          key={field.id}
          className={styles.field}
          style={{
            left: `${field.xcoordinate}%`,
            top: `${field.ycoordinate}%`,
          }}
          title={field.type}
        >
          {field.id}
        </div>
      ))}

      {(players || []).map((player) => {
        const field = fields?.find(
          (f) => f.id === player.position + 1
        );

        if (!field) return null;

        const pieceImage = TAKE_A_CHANCE_PIECES[player.pieceId];

        return (
          <div
            key={player.id}
            className={`${styles.playerPiece} ${player.id === currentPlayerId ? styles.activePiece : ""
              }`}
            style={{
              left: `${field.xcoordinate}%`,
              top: `${field.ycoordinate}%`,
            }}
            title={player.name}
          >
            {pieceImage ? (
              <img
                src={pieceImage}
                alt={`${player.name}s spillebrik`}
                className={styles.playerPieceImage}
              />
            ) : (
              player.name.charAt(0).toUpperCase()
            )}
          </div>
        );
      })}
    </div>
  );
}
