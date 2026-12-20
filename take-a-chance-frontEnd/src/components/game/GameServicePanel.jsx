import TurnResult from "./TurnResult";
import styles from "../../css/game.module.css";

export default function GameServicePanel({
  turnResult,
  onPlayTurn,
  buttonClass,
  buttonText,
  waitingForAction,
  winner,
  onSaveAndExit,
}) {
  return (
    <>
    <aside className={styles.gameActions}>
      <TurnResult
        turnResult={turnResult}
        displayMode="messages"
      />

      <button
        type="button"
        onClick={onPlayTurn}
        className={`${styles.actionButton} ${buttonClass}`}
        disabled={waitingForAction || Boolean(winner)}
      >
        {winner ? "MÅL! 🏁" : buttonText}
      </button>
</aside>
      {!winner && (
        <div className={styles.saveRow}>
          <button
            type="button"
            onClick={onSaveAndExit}
            className={styles.saveButton}
          >
            💾 Gem/afslut
          </button>
        </div>
      )}
    </>
  );
}
