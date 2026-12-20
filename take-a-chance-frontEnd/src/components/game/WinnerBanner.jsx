
import styles from "../../css/game.module.css";

export default function WinnerBanner({ winner, onBack }) {
  if (!winner) return null;

  return (
    <div className={styles.goalBanner}>
      <h2>
        🏆 {winner.name} kom først i mål og har vundet! 🏆
      </h2>

      <p>
        Slutstilling: <strong>{winner.points} point</strong>
      </p>

      <button
        type="button"
        onClick={onBack}
        className={styles.answerSubmitBtn}
      >
        Tilbage til Mine spil
      </button>
    </div>
  );
}
