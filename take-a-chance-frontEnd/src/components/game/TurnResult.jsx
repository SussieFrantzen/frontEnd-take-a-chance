
import QuestionCard from "./QuestionCard";
import FateCard from "./FateCard";
import styles from "../../css/game.module.css";

export default function TurnResult({
  turnResult,
  answerResult,
  playerAnswer,
  setPlayerAnswer,
  onAnswerSubmit,
  onCompleteFateCard,
  onClose,
  displayMode = "all",
}) {
  if (!turnResult) return null;

  const hasCard = Boolean(
    turnResult.questionCard || turnResult.fateCard
  );

  // Spørgsmål og skæbnekort
  if (displayMode === "cards") {
    if (!hasCard) return null;

    return (
      <div className={styles.turnResultBox}>
        {turnResult.questionCard && (
          <QuestionCard
            questionCard={turnResult.questionCard}
            answerResult={answerResult}
            playerAnswer={playerAnswer}
            setPlayerAnswer={setPlayerAnswer}
            onSubmit={onAnswerSubmit}
            onClose={onClose}
          />
        )}

        {turnResult.fateCard && (
          <FateCard
            fateCard={turnResult.fateCard}
            challengeStarted={turnResult.challengeStarted}
            onComplete={onCompleteFateCard}
          />
        )}
      </div>
    );
  }

  // Almindelige spilbeskeder
  if (displayMode === "messages") {
    if (hasCard) return null;

    return (
      <div className={styles.gameMessage}>
        {turnResult.playerName && (
          <p>
            <strong>{turnResult.playerName}</strong> fik{" "}
            <strong>{turnResult.outcome}</strong> og rykkede{" "}
            <strong>{turnResult.movedFields}</strong> felter.
          </p>
        )}

        {turnResult.turnContinues && (
          <p>
            🎉 Første GO! Tryk på knappen igen for at rykke 2 felter!
          </p>
        )}
      </div>
    );
  }

  return null;
}
