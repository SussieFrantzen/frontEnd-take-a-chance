
import styles from "../../css/game.module.css";

export default function FateCard({
  fateCard,
  challengeStarted,
  onComplete,
}) {
  return (
    <div style={{ marginTop: "16px" }}>
      <span className={styles.questionBadge}>
        {challengeStarted
          ? "🐒 Abeudfordring"
          : `🔮 ${fateCard.groupName || "Skæbnekort"}`}
      </span>

      <h3>
        {fateCard.text ||
          fateCard.action ||
          "FateCard trukket!"}
      </h3>

      <button
        type="button"
        onClick={onComplete}
        className={styles.answerSubmitBtn}
        style={{ marginTop: "12px" }}
      >
        Fortsæt
      </button>
    </div>
  );
}
