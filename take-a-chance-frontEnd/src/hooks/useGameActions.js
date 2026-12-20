
import facade from "../context/apiFacade";
import { useNavigate } from "react-router";

export default function useGameActions({
  gameId,
  playerAnswer,
  turnResult,
  setAnswerResult,
  setButtonState,
  setTurnResult,
  setGame,
  setShowAnswerResult,
  refreshGame,
}) {
  const navigate = useNavigate();



  // Indsender svar på spørgsmålskort
  async function handleAnswerSubmit(event) {
    event.preventDefault();

    if (!playerAnswer.trim()) return;

    try {
      const res = await facade.fetchData(
        `/games/${gameId}/question/answer`,
        "POST",
        { playerAnswer: playerAnswer.trim() }
      );

      setAnswerResult(res);
      setShowAnswerResult(true);
      setButtonState("NEUTRAL");

      await refreshGame();
    } catch (err) {
      console.error(err);
      alert(err.message || "Kunne ikke indsende svaret.");
    }
  }

  // Afslutter FateCard eller Monkey Challenge
  async function handleCompleteFateCard() {
    try {
      const endpoint = turnResult?.challengeStarted
        ? `/games/${gameId}/monkey-challenge/complete`
        : `/games/${gameId}/card-action/complete`;

      await facade.fetchData(endpoint, "POST");

      setTurnResult(null);
      setButtonState("NEUTRAL");

      await refreshGame();
    } catch (err) {
      console.error(err);
      alert(err.message || "Kunne ikke fortsætte fra skæbnekortet.");
    }
  }

  // Gemmer spillet og afslutter
  async function handleSaveAndExit() {
    try {
      await facade.fetchData(`/games/${gameId}/save`, "POST");

      navigate("/myGames");
    } catch (err) {
      console.error("Kunne ikke gemme spillet:", err);
      alert(err.message || "Der opstod en fejl da spillet skulle gemmes.");
    }
  }

  return {
    handleAnswerSubmit,
    handleCompleteFateCard,
    handleSaveAndExit,
  };
}
