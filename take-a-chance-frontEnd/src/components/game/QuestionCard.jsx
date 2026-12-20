
import styles from "../../css/game.module.css";

export default function QuestionCard({
  questionCard,
  answerResult,
  playerAnswer,
  setPlayerAnswer,
  onSubmit,
  onClose,
}) {
  return (
    <div style={{ marginTop: "16px" }}>
      <span className={styles.questionBadge}>
        {questionCard.subject} • {questionCard.difficulty}
      </span>

      <h3>{questionCard.question}</h3>

      {!answerResult ? (
        <form onSubmit={onSubmit} className={styles.answerForm}>
          <input
            type="text"
            placeholder="Skriv dit svar her..."
            value={playerAnswer}
            onChange={(e) => setPlayerAnswer(e.target.value)}
            className={styles.answerInput}
            required
          />

          <button
            type="submit"
            className={styles.answerSubmitBtn}
          >
            Indsend svar
          </button>
        </form>
      ) : (
        <div
          className={
            answerResult.correct
              ? styles.feedbackCorrect
              : styles.feedbackWrong
          }
        >

          <button
            type="button"
            onClick={onClose}
            className={styles.closeResultBtn}
            aria-label="Luk resultat"
          >
            ×
          </button>
          <p>{answerResult.message}</p>

          {!answerResult.correct && (
            <div className={styles.correctAnswerBox}>
              <strong>Det rigtige svar:</strong>
              <p>{answerResult.correctAnswer}</p>
            </div>
          )}

          {answerResult.correct && (
            <p>
              ⭐ Du fik {answerResult.pointsAwarded} point!
            </p>
          )}
        </div>
      )}

    </div>
  );
}
